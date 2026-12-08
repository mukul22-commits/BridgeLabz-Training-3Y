# BridgeLabz Training — Submission Progress
**Updated:** 8 December 2026 — submission guides added  
**Repository:** [BridgeLabz-Training-3Y](https://github.com/mukul22-commits/BridgeLabz-Training-3Y)

## Branch and assignment inventory

| Branch | Work present | Latest pushed commit |
|---|---|---|
| `html-practice` | HTML Assignment 1 written answers; Assignment 2 (20 individual HTML exercises); Assignment 3 (15 HTML exercises); submission guide | `1692fe7` |
| `css-practice` | CSS Assignments 5–9; 50 HTML/CSS pairs (100 source files); submission guide | `b900c5e` |
| `bootstrap-practice` | Bootstrap Assignment 10; 10 HTML/CSS pairs (20 source files); submission guide | `c08b4cb` |
| `revision-problems` | JavaScript Assignments 1–10; source fixes and submission guide | `fd49888` |
| `reviews` | Progress report and tracker | `f55f5a1` |

## Assignment details

### HTML
- Assignment 1 contains written explanations and architecture diagrams in `answers.md`.
- Assignment 1, Question 7 explicitly requires a genuine VS Code setup screenshot. This evidence must be captured on the learner's machine; no screenshot has been fabricated.
- Assignment 2 has 20 separate HTML exercise files.
- Assignment 3 has 15 separate HTML exercise files.

### CSS
- Assignments 5–9 have separate HTML and CSS files for each question.
- Browser review at desktop and mobile widths is still required. The generated pages need question-by-question comparison with the detailed PDF requirements before mentor submission.

### Bootstrap
- Assignment 10 has 10 separate HTML and CSS pairs.
- Bootstrap 5.3.3 is loaded through the jsDelivr CDN. The carousel page uses the Bootstrap bundle.

### JavaScript
- Assignments 1–2 were already present in the repository.
- Assignments 3–8 contain standalone JavaScript exercises.
- Assignment 7 includes matching browser demo pages.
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

## Corrections committed on 8 December 2026

- Assignment 7 Q1: inline edit/save, delete, parent-level event delegation and outside-click auto-save.
- Assignment 9 Q5: corrected the employee hierarchy markup and selectors; added manager highlighting, contact reveal, department highlighting, random sibling selection and team collapse/expand.
- Assignment 9 Q6: added dynamic topics, per-topic `.on()` handlers, `.off()` when removing a selected topic, and inserted success messages.
- Assignment 9 Q9: loaded jQuery 1.12.4 and 3.7.1 simultaneously with `noConflict(true)`; separated carousel/widgets from modal/tooltips.
- Assignment 9 Q10: added live validation, inline errors, red/green borders and session-level email uniqueness checks.
- Assignment 10 Q4: replaced unrelated external API calls with the question-specific JSON Server `/users`, `/orders` and `/products` resources; added five sample records per resource, loading skeletons and partial-failure reporting.
- Assignment 10 Q6: implemented the form-based Axios GET duplicate check and POST registration against its own `users` resource.

- Added GitHub Actions workflow `.github/workflows/assignment-validation.yml` to run `node --check` across JavaScript files and parse every JSON file. First run passed: [Assignment Source Validation](https://github.com/mukul22-commits/BridgeLabz-Training-3Y/actions/runs/48110485462).
- Independently inspected all six Assignment 10 JSON files: every collection has at least five sample records; Q4 has five users, five orders and five products.

## Submission guides added

Each work branch now has a `SUBMISSION-README.md` describing the folder organization and how to open/run its exercises. The guides also identify the required local screenshot and manual checks.

## Remaining QA and evidence

1. Run all Node-compatible JavaScript files with Node.js and fix any syntax/runtime issues.
2. Run browser-only exercises and check the browser console.
3. Start each JSON Server instance and test the API operations.
4. Check CSS and Bootstrap pages at desktop, tablet and mobile widths, then reconcile each against its specific question.
5. Capture and add the genuine VS Code screenshot for HTML Assignment 1, Question 7.
6. Review every solution against the PDF line-by-line before final mentor submission.

**Status:** source files have been committed and pushed to the named branches. This is not yet a fully verified final submission: browser/runtime QA, detailed requirement reconciliation and the requested local screenshot remain outstanding.
