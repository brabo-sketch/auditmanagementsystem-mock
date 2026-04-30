const $ = (q, root=document) => root.querySelector(q);
const $$ = (q, root=document) => [...root.querySelectorAll(q)];

function riskBadge(r){ return `<span class="badge ${r}">${r}</span>`; }
function statusBadge(s){
  const cls = s === 'Overdue' ? 'Critical' : s === 'In Progress' || s === 'Planning' || s === 'Fieldwork' ? 'Medium' : s === 'Closed' ? 'Low' : 'High';
  return `<span class="badge ${cls}">${s}</span>`;
}

function switchView(id){
  $$('.view').forEach(v=>v.classList.toggle('active', v.id === id));
  $$('.nav-link').forEach(b=>b.classList.toggle('active', b.dataset.view === id));
  window.scrollTo({top:0, behavior:'smooth'});
}

$$('.nav-link').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.view)));
$$('[data-jump]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.jump)));

function renderHome(){
  $('#kpiUniverse').textContent = AMS_DATA.universe.length;
  $('#kpiEngagements').textContent = AMS_DATA.engagements.filter(e=>e.phase !== 'Closed').length;
  $('#kpiHighFindings').textContent = AMS_DATA.findings.filter(f=>['High','Critical'].includes(f.rating)).length;
  $('#kpiOverdue').textContent = AMS_DATA.actions.filter(a=>a.status === 'Overdue').length;

  const groups = ['Critical','High','Medium','Low'].map(r=>({risk:r,count:AMS_DATA.universe.filter(u=>u.risk===r).length}));
  const max = Math.max(...groups.map(g=>g.count),1);
  $('#chartBars').innerHTML = groups.map(g=>`<div class="bar-row"><span>${g.risk}</span><div class="bar-track"><div class="bar-fill" style="width:${(g.count/max)*100}%"></div></div><b>${g.count}</b></div>`).join('');

  $('#activityList').innerHTML = AMS_DATA.activity.map(a=>`<div class="activity-item"><div>${a.text}</div><small>${a.time}</small></div>`).join('');
}

function renderUniverse(){
  const funcs = [...new Set(AMS_DATA.universe.map(u=>u.function))];
  $('#functionFilter').innerHTML = '<option value="">All functions</option>' + funcs.map(f=>`<option>${f}</option>`).join('');
  const draw = () => {
    const q = $('#universeSearch').value.toLowerCase();
    const r = $('#riskFilter').value;
    const f = $('#functionFilter').value;
    const rows = AMS_DATA.universe.filter(u => (!q || Object.values(u).join(' ').toLowerCase().includes(q)) && (!r || u.risk===r) && (!f || u.function===f));
    $('#universeTable').innerHTML = rows.map(u=>`<tr><td><b>${u.area}</b></td><td>${u.function}</td><td>${u.owner}</td><td>${riskBadge(u.risk)}</td><td>${u.lastAudit}</td><td>${u.next}</td><td>${statusBadge(u.status)}</td></tr>`).join('');
  };
  ['universeSearch','riskFilter','functionFilter'].forEach(id=>$('#'+id).addEventListener('input',draw));
  draw();
}

function renderPlan(){
  const lanes = ['Not Started','Planning','Fieldwork','Reporting'];
  $('#planBoard').innerHTML = lanes.map(l=>`<div class="lane"><h3>${l}</h3>${AMS_DATA.plan.filter(p=>p.status===l).map(p=>`<div class="plan-card"><b>${p.title}</b><p>${p.quarter} • ${p.hours} hrs</p>${riskBadge(p.risk)}</div>`).join('') || '<p style="color:var(--muted)">No items</p>'}</div>`).join('');
}

function renderEngagements(){
  $('#engagementCards').innerHTML = AMS_DATA.engagements.map((e,i)=>`<div class="eng-card ${i===0?'active':''}" data-id="${e.id}"><b>${e.title}</b><p>${e.id}</p><div class="progress"><div style="width:${e.progress}%"></div></div><small>${e.phase} • ${e.progress}%</small><br>${riskBadge(e.risk)}</div>`).join('');
  function detail(id){
    const e = AMS_DATA.engagements.find(x=>x.id===id) || AMS_DATA.engagements[0];
    const stageHtml = e.stages.map((s,i)=>{
      const p = Math.round((i+1)/e.stages.length*100);
      const cls = p < e.progress ? 'done' : Math.abs(p-e.progress) < 18 ? 'current' : '';
      return `<div class="stage ${cls}"><span>${cls==='done'?'✓':cls==='current'?'●':'○'}</span><div><b>${s}</b><br><small>${cls==='done'?'Completed':cls==='current'?'Current stage':'Pending'}</small></div></div>`;
    }).join('');
    $('#engagementDetail').innerHTML = `<p class="eyebrow">${e.id}</p><h2>${e.title}</h2><p style="color:var(--muted)">${e.scope}</p><div class="finding-meta">${riskBadge(e.risk)}${statusBadge(e.phase)}<span class="badge Medium">${e.owner}</span></div><h3>Audit Workflow</h3><div class="stage-list">${stageHtml}</div><h3>Workspace Links</h3><div class="quick-list"><button class="secondary small">Planning Memo</button> <button class="secondary small">Walkthrough</button> <button class="secondary small">ELRA</button> <button class="secondary small">Audit Program</button> <button class="secondary small">Working Papers</button></div>`;
  }
  detail(AMS_DATA.engagements[0].id);
  $$('.eng-card').forEach(c=>c.addEventListener('click',()=>{$$('.eng-card').forEach(x=>x.classList.remove('active')); c.classList.add('active'); detail(c.dataset.id);}));
}

function renderFindings(){
  const draw = () => {
    const q = $('#findingSearch').value.toLowerCase();
    const r = $('#ratingFilter').value;
    const s = $('#findingStatusFilter').value;
    const rows = AMS_DATA.findings.filter(f => (!q || Object.values(f).join(' ').toLowerCase().includes(q)) && (!r || f.rating===r) && (!s || f.status===s));
    $('#findingList').innerHTML = rows.map(f=>`<article class="finding-card"><div class="finding-top"><div><h3>${f.id}: ${f.title}</h3><small>${f.engagement}</small></div><div>${riskBadge(f.rating)} ${statusBadge(f.status)}</div></div><div class="finding-meta"><span class="badge Medium">Owner: ${f.owner}</span></div><div class="finding-body"><div class="mini"><b>Criteria</b><p>${f.criteria}</p></div><div class="mini"><b>Condition</b><p>${f.condition}</p></div><div class="mini"><b>Cause</b><p>${f.cause}</p></div><div class="mini"><b>Risk / Effect</b><p>${f.risk}</p></div><div class="mini"><b>Recommendation</b><p>${f.recommendation}</p></div></div></article>`).join('');
  };
  ['findingSearch','ratingFilter','findingStatusFilter'].forEach(id=>$('#'+id).addEventListener('input',draw));
  draw();
}

function renderActions(){
  $('#actionsTable').innerHTML = AMS_DATA.actions.map(a=>`<tr><td><b>${a.action}</b></td><td>${a.owner}</td><td>${a.finding}</td><td>${a.due}</td><td>${statusBadge(a.status)}</td><td>${a.validation}</td></tr>`).join('');
}

function renderReports(){
  $('#reportGrid').innerHTML = AMS_DATA.reports.map(r=>`<div class="report-card"><p class="eyebrow">${r.type}</p><h3>${r.title}</h3><p>${r.desc}</p><button class="secondary small">Preview Report</button></div>`).join('');
}

$('#globalSearch').addEventListener('keydown', e=>{
  if(e.key !== 'Enter') return;
  const q = e.target.value.trim().toLowerCase();
  if(!q) return;
  const results = [];
  AMS_DATA.universe.forEach(x=>{ if(Object.values(x).join(' ').toLowerCase().includes(q)) results.push(`<li><b>Audit Universe:</b> ${x.area}</li>`); });
  AMS_DATA.findings.forEach(x=>{ if(Object.values(x).join(' ').toLowerCase().includes(q)) results.push(`<li><b>Finding:</b> ${x.id} - ${x.title}</li>`); });
  AMS_DATA.engagements.forEach(x=>{ if(Object.values(x).join(' ').toLowerCase().includes(q)) results.push(`<li><b>Engagement:</b> ${x.title}</li>`); });
  $('#modalContent').innerHTML = `<h2>Search results for "${q}"</h2><ul>${results.join('') || '<li>No matching mock records found.</li>'}</ul>`;
  $('#modal').classList.add('show');
});
$('#closeModal').addEventListener('click',()=>$('#modal').classList.remove('show'));
$('#modal').addEventListener('click',e=>{ if(e.target.id==='modal') $('#modal').classList.remove('show'); });

renderHome(); renderUniverse(); renderPlan(); renderEngagements(); renderFindings(); renderActions(); renderReports();
