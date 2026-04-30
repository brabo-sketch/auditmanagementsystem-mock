# IA Connect - Audit Management System Mock Site

This is a static GitHub Pages-ready mock-up of an Audit Management System for Internal Audit.

It does not require a backend, database, Microsoft login, SharePoint, Power Automate, or paid hosting.

## What is included

- `index.html` - main website
- `style.css` - full SharePoint-style corporate UI
- `data.js` - sample audit data
- `app.js` - navigation, filters, dashboards, search, and simulated workflow logic
- `README.md` - setup guide

## Mock modules

1. Home / Executive Dashboard
2. Audit Universe
3. Annual Audit Plan
4. Engagement Workspace
5. Findings Register
6. Management Action Plan Tracker
7. Report Center
8. Admin & Metadata

## Prerequisites

You only need:

1. A GitHub account
2. A computer browser
3. The files in this folder

Optional:

- VS Code if you want to edit the files locally
- GitHub Desktop if you prefer drag-and-drop repository management

## How to run locally

1. Open the folder.
2. Double-click `index.html`.
3. The site will open in your browser.

No installation is required.

## How to publish on GitHub Pages

### Step 1 - Create a GitHub repository

1. Go to GitHub.
2. Click **New repository**.
3. Suggested repository name: `audit-management-system-mock`.
4. Set visibility to **Private** if this is for internal demo only, or **Public** if you want easier GitHub Pages access.
5. Click **Create repository**.

### Step 2 - Upload the files

1. Open the repository.
2. Click **Add file**.
3. Click **Upload files**.
4. Upload these files:
   - `index.html`
   - `style.css`
   - `data.js`
   - `app.js`
   - `README.md`
5. Click **Commit changes**.

### Step 3 - Enable GitHub Pages

1. Go to repository **Settings**.
2. Go to **Pages**.
3. Under **Build and deployment**, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
4. Click **Save**.
5. Wait 1 to 3 minutes.
6. GitHub will show the published site URL.

## Suggested management demo flow

Use this order when presenting:

1. Start at the Home page.
2. Explain that this is a mock AMS portal, not the final production system.
3. Show the dashboard KPIs.
4. Open Audit Universe and explain risk-based planning.
5. Open Annual Plan and show status by audit phase.
6. Open Engagement Workspace and show the audit lifecycle.
7. Open Findings Register and explain the audit finding structure:
   - Criteria
   - Condition
   - Cause
   - Risk / Effect
   - Recommendation
8. Open Action Plan Tracker and explain management accountability.
9. Open Report Center and explain future reporting packs.
10. End with Admin & Metadata to explain how the real system can be configured.

## How to edit sample data

Open `data.js` and update the sample records.

Examples:

- Add more auditable areas under `universe`
- Add more annual audit plan items under `plan`
- Add audit engagements under `engagements`
- Add findings under `findings`
- Add management actions under `actions`
- Add report types under `reports`

## Important note

This is a front-end prototype. It is intended for visual demo, stakeholder alignment, and requirements discussion.

For actual deployment, the next version should define:

- user roles and permissions
- database or SharePoint list structure
- workflow approvals
- audit trail requirements
- file attachment handling
- report export requirements
- confidentiality and access restrictions
