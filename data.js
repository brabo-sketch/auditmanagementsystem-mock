const AMS_DATA = {
  universe: [
    {area:'Procurement PR-to-PO', function:'Supply Chain / Purchasing', owner:'Purchasing Head', risk:'High', lastAudit:'2025-Q4', next:'2026-Q2', status:'In Annual Plan'},
    {area:'Store Inventory Management', function:'Store Operations', owner:'SOPC Head', risk:'Critical', lastAudit:'2025-Q3', next:'2026-Q1', status:'Active Engagement'},
    {area:'3PL Governance and Inventory Custody', function:'Logistics', owner:'Transport / Logistics Head', risk:'High', lastAudit:'2025-Q4', next:'2026-Q2', status:'Follow-up'},
    {area:'Travel and Expense Management', function:'Finance / HCM', owner:'Finance Director', risk:'Medium', lastAudit:'2024-Q4', next:'2026-Q3', status:'Planned'},
    {area:'SAP Access Management', function:'Information Technology', owner:'IT Operations Head', risk:'High', lastAudit:'2025-Q2', next:'2026-Q2', status:'Planned'},
    {area:'Product Development Process', function:'Brands / Product Dev', owner:'Product Development Head', risk:'Medium', lastAudit:'Not yet audited', next:'2026-Q4', status:'Universe Only'},
    {area:'Vendor Accreditation', function:'Purchasing / Finance', owner:'Purchasing Head', risk:'High', lastAudit:'2025-Q4', next:'2026-Q2', status:'In Annual Plan'},
    {area:'Payroll and Timekeeping', function:'HCM / Finance', owner:'HCM Head', risk:'Medium', lastAudit:'2024-Q3', next:'2026-Q3', status:'Planned'}
  ],
  plan: [
    {title:'Store Inventory Count Governance Review', quarter:'Q1', status:'Fieldwork', hours:380, risk:'Critical'},
    {title:'Procurement PR-to-PO Review', quarter:'Q2', status:'Planning', hours:320, risk:'High'},
    {title:'Vendor Accreditation Review', quarter:'Q2', status:'Planning', hours:260, risk:'High'},
    {title:'SAP Access Management Audit', quarter:'Q2', status:'Not Started', hours:300, risk:'High'},
    {title:'Travel and Expense Policy Compliance', quarter:'Q3', status:'Not Started', hours:180, risk:'Medium'},
    {title:'Payroll and Timekeeping Review', quarter:'Q3', status:'Not Started', hours:240, risk:'Medium'},
    {title:'Product Development Process Advisory', quarter:'Q4', status:'Not Started', hours:220, risk:'Medium'},
    {title:'3PL Governance Follow-up', quarter:'Q2', status:'Reporting', hours:140, risk:'High'}
  ],
  engagements: [
    {id:'ENG-2026-001', title:'Store Inventory Count Governance Review', owner:'Audit Manager - Operations', auditee:'SOPC / Store Operations / Loss Prevention', phase:'Fieldwork', progress:62, risk:'Critical', scope:'Evaluate governance over store inventory counts, cut-off, variance reconciliation, accountability, and second-line monitoring.', stages:['Engagement Memo','Walkthrough','ELRA','Audit Program','Fieldwork','Findings Discussion','Report Issuance']},
    {id:'ENG-2026-002', title:'Procurement PR-to-PO Review', owner:'Audit Manager - Operations', auditee:'Purchasing / Finance', phase:'Planning', progress:34, risk:'High', scope:'Assess PR approval, PO creation, competitive bidding, repeat-order validation, approval matrix alignment, and documentation completeness.', stages:['Engagement Memo','Walkthrough','ELRA','Audit Program','Fieldwork','Findings Discussion','Report Issuance']},
    {id:'ENG-2026-003', title:'SAP Access Management Audit', owner:'Audit Manager - IT Audit', auditee:'IT Operations / Business Process Owners', phase:'Not Started', progress:8, risk:'High', scope:'Review access provisioning, approval, privileged access, periodic review, and segregation of duties monitoring.', stages:['Engagement Memo','Walkthrough','ELRA','Audit Program','Fieldwork','Findings Discussion','Report Issuance']}
  ],
  findings: [
    {id:'F-001', title:'Minimum quotation requirement is ambiguous and not consistently evidenced', engagement:'Procurement PR-to-PO Review', rating:'High', status:'For Management Response', owner:'Purchasing Head', criteria:'Purchasing policy should require clear competitive sourcing rules and supporting documents.', condition:'Some sampled purchases did not have complete quotation support or clear sourcing basis.', cause:'Policy language uses optional wording and repository ownership is not centralized.', risk:'Vendor selection may not consistently demonstrate fairness, price reasonableness, and transparency.', recommendation:'Revise the policy to define minimum bidding requirements, exceptions, repeat-order validation evidence, and repository ownership.'},
    {id:'F-002', title:'3PL inventory accountability and claims monitoring are not centrally governed', engagement:'3PL Governance Follow-up', rating:'High', status:'Agreed', owner:'Logistics Head', criteria:'MSA requires custody accountability, claims timing, and supporting documentation.', condition:'Inventory KPI monitoring and claims tracking are handled across different owners without one governance tracker.', cause:'No formal third-party governance policy and no defined single accountability owner.', risk:'Late claims, unrecovered losses, and unresolved inventory discrepancies may occur.', recommendation:'Establish 3PL governance policy, claims tracker, KPI dashboard, and RACI for inventory-related oversight.'},
    {id:'F-003', title:'Store variance reconciliation aging lacks clear escalation thresholds', engagement:'Store Inventory Count Governance Review', rating:'Critical', status:'Draft', owner:'SOPC Head', criteria:'Inventory variances should be analyzed, aged, escalated, and closed within defined timelines.', condition:'Aging of unresolved variances is monitored but escalation criteria are not yet consistently defined.', cause:'Current cadence focuses on count completion, with less formal rules for variance closure accountability.', risk:'Material stock differences may remain unresolved and root causes may not be corrected timely.', recommendation:'Define RAG thresholds, escalation owners, closure evidence, and dashboard reporting for aged variances.'},
    {id:'F-004', title:'Periodic SAP access review evidence is incomplete', engagement:'SAP Access Management Audit', rating:'Medium', status:'Draft', owner:'IT Operations Head', criteria:'User access must be periodically reviewed by business owners and exceptions remediated.', condition:'Some business owner confirmations are not stored in a standard repository.', cause:'Review evidence is captured through email rather than a controlled workflow.', risk:'Unauthorized or inappropriate access may remain active.', recommendation:'Implement standard access review certification with repository, owner sign-off, and exception tracking.'}
  ],
  actions: [
    {action:'Revise Purchasing Policy to require documented competitive bidding and exception rules', owner:'Purchasing Head', finding:'F-001', due:'2026-06-30', status:'Open', validation:'Not Started'},
    {action:'Create centralized procurement document repository and retention rule', owner:'Purchasing Head', finding:'F-001', due:'2026-07-15', status:'Open', validation:'Not Started'},
    {action:'Draft and approve Third-Party Governance Policy for 3PL providers', owner:'Logistics Head', finding:'F-002', due:'2026-05-31', status:'In Progress', validation:'Pending Evidence'},
    {action:'Implement claims tracker with SLA countdown and supporting evidence fields', owner:'Transport Lead', finding:'F-002', due:'2026-05-15', status:'Overdue', validation:'Pending Evidence'},
    {action:'Define variance aging thresholds and escalation matrix', owner:'SOPC Head', finding:'F-003', due:'2026-06-15', status:'Open', validation:'Not Started'},
    {action:'Create SAP access review certification repository', owner:'IT Operations Head', finding:'F-004', due:'2026-08-30', status:'Open', validation:'Not Started'}
  ],
  reports: [
    {title:'Audit & Risk Committee Pack', type:'Board / ARC', desc:'Summary of audit plan status, high-risk findings, overdue actions, and management attention items.'},
    {title:'Engagement Report Template', type:'Engagement', desc:'Standard audit report structure with executive summary, scope, rating, findings, and action plans.'},
    {title:'Monthly Follow-up Report', type:'Monitoring', desc:'Action plan aging, overdue items, validation status, and closure trend.'},
    {title:'Annual Audit Plan Status', type:'Dashboard', desc:'Planned vs actual audits, utilization, delays, and coverage by risk category.'},
    {title:'Findings Theme Analysis', type:'Analytics', desc:'Recurring root causes, control themes, departments affected, and risk concentration.'},
    {title:'Open Issues by Owner', type:'Management', desc:'Accountability report showing unresolved issues grouped by responsible owner.'}
  ],
  activity: [
    {text:'Finding F-003 drafted for Store Inventory Count Governance Review.', time:'Today, 9:30 AM'},
    {text:'3PL Governance action plan evidence requested from Logistics.', time:'Yesterday, 4:12 PM'},
    {text:'Procurement PR-to-PO engagement moved to Planning.', time:'Apr 29, 2026'},
    {text:'SAP Access Management added to Q2 audit plan.', time:'Apr 28, 2026'}
  ]
};
