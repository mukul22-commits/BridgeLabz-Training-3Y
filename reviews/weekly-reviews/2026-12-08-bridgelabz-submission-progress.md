# BridgeLabz Training — Submission Progress
**Updated:** 8 December 2026  
**Repository:** [BridgeLabz-Training-3Y](https://github.com/mukul22-commits/BridgeLabz-Training-3Y)

## Branch and assignment inventory

| Branch | Work present | Latest pushed commit |
|---|---|---|
| `html-practice` | HTML Assignment 1 written answers; Assignment 2 (20 individual HTML exercises); Assignment 3 (15 HTML exercises) | Existing branch head |
| `css-practice` | CSS Assignments 5–9; 50 HTML/CSS pairs (100 source files) | `3562fda` |
| `bootstrap-practice` | Bootstrap Assignment 10; 10 HTML/CSS pairs (20 source files) | `18c34f0` |
| `revision-problems` | JavaScript Assignments 1–10; Assignments 3–10 added as 72 JS files, plus browser pages and JSON Server sample data for Assignments 9–10 | `79c327b` |
| `reviews` | This progress report | To be pushed |

## Assignment details

### HTML
- Assignment 1 contains written explanations and architecture diagrams in `answers.md`.
- Assignment 1, Question 7 explicitly requires a genuine VS Code setup screenshot. This evidence must be captured on the learner's machine; no screenshot has been fabricated.
- Assignment 2 has 20 separate HTML exercise files.
- Assignment 3 has 15 separate HTML exercise files.

### CSS
- Assignments 5–9 have separate HTML and CSS files for each question.
- Review each page in a browser at desktop and mobile widths. CSS solutions are authored as practice demonstrations; visual verification is still required.

### Bootstrap
- Assignment 10 has 10 separate HTML and CSS pairs.
- Bootstrap 5.3.3 is loaded through the official jsDelivr CDN. The carousel page uses the Bootstrap bundle.

### JavaScript
- Assignments 1–2 were already present in the repository.
- Assignments 3–8 contain standalone JavaScript exercises.
- Assignment 9 contains jQuery scripts and matching HTML pages.
- Assignment 10 contains AJAX/API scripts, matching HTML pages and separate JSON Server sample data files.

## JSON Server setup for Assignment 10

Run each exercise from its own folder and use only its matching JSON file:

```powershell
npx json-server --watch q01-real-time-live-search-db.json --port 3001
npx json-server --watch q02-employee-status-dashboard-db.json --port 3002
npx json-server --watch q03-task-manager-with-filters-db.json --port 3003
npx json-server --watch q04-multi-api-dashboard-db.json --port 3004
npx json-server --watch q05-college-timetable-viewer-db.json --port 3005
npx json-server --watch q06-user-registration-duplicate-check-db.json --port 3006
```

Install Axios for Question 6 and open the matching HTML page through a local development server. The browser must be able to reach the JSON Server port.

## Verification still required

1. Run all Node-compatible JavaScript files with the installed Node.js version.
2. Run browser-only exercises in a browser and check the console.
3. Start each JSON Server instance and test GET/PATCH/POST requests.
4. Check all CSS and Bootstrap pages at desktop, tablet and mobile widths.
5. Capture and add the genuine VS Code screenshot for HTML Assignment 1, Question 7.
6. Review the solutions against the PDF line-by-line before final mentor submission.

**Status:** source files and branch commits have been pushed for the listed work. The checklist above distinguishes pushed source code from machine-specific evidence and runtime/visual QA that has not been independently completed.
