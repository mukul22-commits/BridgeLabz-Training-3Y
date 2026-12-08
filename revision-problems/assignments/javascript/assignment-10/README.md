# Assignment 10 — JSON Server Setup

Each question uses only its own database file. Start each server in a separate PowerShell terminal from this folder.

| Question | Database file | Port | Resource endpoints |
|---|---|---:|---|
| Q1 Live Search | q01-real-time-live-search-db.json | 3001 | /products |
| Q2 Employee Status | q02-employee-status-dashboard-db.json | 3002 | /employees |
| Q3 Task Manager | q03-task-manager-with-filters-db.json | 3003 | /tasks |
| Q4 Multi-API Dashboard | q04-multi-api-dashboard-db.json | 3004 | /users, /orders, /products |
| Q5 Timetable Viewer | q05-college-timetable-viewer-db.json | 3005 | /timetable |
| Q6 Registration | q06-user-registration-duplicate-check-db.json | 3006 | /users |

## Install and run

Install JSON Server once:

```powershell
npm install --global json-server@0.17.4
```

Run each command from this directory in its own terminal:

```powershell
json-server --watch q01-real-time-live-search-db.json --port 3001
json-server --watch q02-employee-status-dashboard-db.json --port 3002
json-server --watch q03-task-manager-with-filters-db.json --port 3003
json-server --watch q04-multi-api-dashboard-db.json --port 3004
json-server --watch q05-college-timetable-viewer-db.json --port 3005
json-server --watch q06-user-registration-duplicate-check-db.json --port 3006
```

Open each matching HTML file in a browser. Q1/Q3 use jQuery AJAX; Q2 uses XMLHttpRequest GET/PATCH; Q4/Q5 use Fetch; Q6 uses Axios GET/POST. Keep each database and port paired as shown.
