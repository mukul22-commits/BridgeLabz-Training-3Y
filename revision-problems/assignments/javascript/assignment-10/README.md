# Assignment 10 — JSON Server setup

Each question uses its own JSON file and port, as required by the assignment. From this directory, start the relevant server in a separate terminal:

| Question | File | Port | Resource |
|---|---|---:|---|
| 1 | q01-real-time-live-search-db.json | 3001 | /products |
| 2 | q02-employee-status-dashboard-db.json | 3002 | /employees |
| 3 | q03-task-manager-with-filters-db.json | 3003 | /tasks |
| 4 | q04-multi-api-dashboard-db.json | 3004 | /users |
| 5 | q05-college-timetable-viewer-db.json | 3005 | /timetable |
| 6 | q06-user-registration-duplicate-check-db.json | 3006 | /users |

Example:

```powershell
npx json-server --watch q01-real-time-live-search-db.json --port 3001
```

Open the corresponding HTML page using a local development server. Do not open the HTML as a `file://` URL when testing browser requests. Questions 1–5 use jQuery or Fetch/XHR as indicated; Question 6 uses Axios.
