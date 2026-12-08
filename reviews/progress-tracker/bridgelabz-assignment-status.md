# BridgeLabz Training — Assignment Completion Tracker

**Updated:** 8 December 2026  
**Repository:** https://github.com/mukul22-commits/BridgeLabz-Training-3Y

## Branches and pushed work

| Branch | Contents | Latest commit |
|---|---|---|
| `html-practice` | Supplementary HTML practice set: written answers, 20 Assignment 2 pages and 15 Assignment 3 pages | `1692fe7` |
| `css-practice` | CSS Assignments 5–9; 50 question-specific HTML/CSS pairs | `0ac41aa` |
| `bootstrap-practice` | Bootstrap Assignment 10; 10 responsive HTML/CSS pairs using Bootstrap 5.3.3 CDN | `526e465` |
| `revision-problems` | JavaScript Assignments 1–10, browser demo pages, six JSON Server databases and setup instructions | `daef810` |
| `reviews` | Weekly review and this completion tracker | `d27806f` |

## PDF assignment coverage

### CSS — Assignments 5–9
- 10 questions per assignment.
- Each question has its own HTML file and matching CSS file.
- The pages implement the PDF's requested layouts, selectors, box model, typography, effects, Flexbox/Grid, animations, filters and responsive breakpoints.

### Bootstrap — Assignment 10
- 10 separate HTML/CSS pairs.
- Includes the company landing page, portfolio, product catalogue, restaurant menu, themed blog, notifications, task tracker, pricing cards, pagination and travel carousel/progress bar.
- Uses Bootstrap 5 via CDN; the carousel loads the Bootstrap bundle.

### JavaScript — Assignments 1–10
- Assignments 1–3: 10 questions each.
- Assignment 4: 9 questions, including class/object exercises and browser forms.
- Assignment 5: 9 questions covering callbacks, `this`, constructors, prototypes, inheritance, closures and `myMap()`.
- Assignment 6: 9 PDF questions covering Promises, async/await, event-loop ordering, retry logic and API fetching. An additional practice file is also included.
- Assignment 7: 9 DOM exercises with matching HTML demos.
- Assignment 8: 9 ES6 classes, inheritance, private fields and array-method exercises.
- Assignment 9: 10 jQuery exercises with matching HTML demos.
- Assignment 10: 6 AJAX/API exercises with matching HTML pages and individual JSON Server databases.

### Supplemental HTML branch
The `html-practice` branch retains the HTML learning exercises and written answers previously added to the repository. The merged 83-page PDF supplied for this task begins with CSS Assignment 5 and contains the CSS, Bootstrap and JavaScript assignments listed above.

## Assignment 10 — JSON Server ports

Run each database in a separate PowerShell terminal from `revision-problems/assignments/javascript/assignment-10`. Each question uses only its own JSON file.

| Question | Port | Resource |
|---|---:|---|
| Q1 Live Search | 3001 | `/products` |
| Q2 Employee Status | 3002 | `/employees` |
| Q3 Task Manager | 3003 | `/tasks` |
| Q4 Multi-API Dashboard | 3004 | `/users`, `/orders`, `/products` |
| Q5 Timetable | 3005 | `/timetable` |
| Q6 Registration | 3006 | `/users` |

Install JSON Server once with `npm install --global json-server`. The exact commands and matching HTML launch instructions are in `revision-problems/assignments/javascript/assignment-10/README.md`. Each database contains at least five sample records in its resource collections.

## Important implementation corrections

- CSS Assignments 5–9 were rewritten from generic scaffolds into individual question-specific solutions.
- Bootstrap Assignment 10 pages were rewritten to match each scenario and required Bootstrap components.
- JavaScript Assignment 4 includes functional form-builder, student validation, ticket booking, login validation and dynamic object-update browser demos.
- JavaScript Assignment 5 now includes the required Person/Student inheritance, Person → Faculty → Professor prototype chain, multiplier closure, custom `myMap()`, and ES6 `extends`/`super()` example.
- JavaScript Assignment 10 Q2 uses XMLHttpRequest for both GET and PATCH with rollback on failure; Q3 uses priority/completed query parameters and PATCH; Q5 fetches `/timetable?day=...` and handles empty days.
- Assignment 10 Q3's JSON schema contains `priority` and `completed`; Q5's timetable data contains subject, faculty and time fields.

## Automated source validation

The GitHub Actions workflow checks JavaScript syntax with `node --check` and parses JSON files. The latest successful run after the JavaScript and JSON corrections is:

[Assignment Source Validation — successful run](https://github.com/mukul22-commits/BridgeLabz-Training-3Y/actions/runs/48118274611)

**Completion status:** All assignment source files and setup instructions have been committed and pushed to their designated branches. The automated JavaScript/JSON validation passed. Browser pages and JSON Server demos are ready to open/run using the branch guides.
