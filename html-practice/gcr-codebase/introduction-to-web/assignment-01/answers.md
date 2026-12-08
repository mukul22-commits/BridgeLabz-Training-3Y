# Assignment 1 — Web Fundamentals

## 1. Frontend, backend and full-stack development
- **Frontend:** the browser-facing interface users see and interact with. Example: a product listing, navigation menu and checkout form.
- **Backend:** server-side logic, authentication, business rules and APIs. Example: validating an order and calculating its total.
- **Full-stack:** work spanning frontend and backend, often including database integration.
In an online store, the product page is frontend; order processing is backend; a developer building both works full-stack.

## 2. Client–server model
```mermaid
flowchart LR
 B[Browser / Client] -->|HTTP request| S[Web Server]
 S -->|HTTP response: HTML, CSS, JS| B
```
The client sends a request and the server processes it and returns a response.

## 3. How a browser requests and displays a page
1. The user enters a URL or selects a link.
2. DNS resolves the domain name.
3. The browser establishes a connection (typically HTTPS with TLS).
4. It sends an HTTP request.
5. The server returns HTML and references to assets.
6. The browser parses HTML into the DOM and CSS into the CSSOM.
7. It calculates layout, paints and composites the page. JavaScript can update it.

## 4. Web development environment tools
| Tool | Purpose |
|---|---|
| VS Code or another editor | Write and organize source files |
| Browser | Run and inspect web pages |
| Developer Tools | Inspect DOM, styles, console and network requests |
| Git | Track changes and collaborate |
| Node.js and npm | Run JavaScript tooling and manage packages when needed |
| Local server | Serve files locally and support reloads |
| Terminal | Run commands, tests and tools |

## 5. What is a web server?
A web server is software (and the computer running it) that accepts HTTP/HTTPS requests and returns web resources or application responses. Examples include Nginx, Apache HTTP Server, Microsoft IIS, Caddy and Node.js-based servers.

## 6. Roles in a project
- **Frontend developer:** user interface, accessibility, responsive behavior and browser-side interactions.
- **Backend developer:** APIs, authentication, validation, business logic and server integrations.
- **Database administrator:** availability, backups, permissions, performance, monitoring and recovery.
They collaborate through API contracts, data models, testing and deployment.

## 7. VS Code installation and configuration — screenshot required
1. Download VS Code from https://code.visualstudio.com/.
2. Install and open the project folder.
3. Use built-in HTML, CSS and JavaScript language support.
4. Create `index.html`, `styles.css` and `script.js`.
5. Open the HTML page in a browser and inspect it with Developer Tools.
6. Optionally install Live Server from the VS Code Marketplace if allowed by the course.
**Student evidence pending:** capture and add a genuine screenshot showing VS Code and the project files. No screenshot has been fabricated.

## 8. Static and dynamic websites
- **Static:** serves pre-authored files whose content generally remains the same until files change. Example: a simple HTML/CSS portfolio.
- **Dynamic:** generates or updates content based on user input, stored data, authentication or server-side logic. Example: an online banking dashboard showing account data.

## 9. Five browsers and rendering engines
| Browser | Common rendering engine |
|---|---|
| Google Chrome | Blink |
| Microsoft Edge (Chromium) | Blink |
| Opera (current Chromium-based releases) | Blink |
| Mozilla Firefox | Gecko / Quantum |
| Apple Safari | WebKit |
Rendering engines parse HTML/CSS and render pages. Implementations, standards support and platform integration differ. Browser versions can change, so test target browsers.

## 10. Basic web architecture
```mermaid
flowchart LR
 C[Browser / Client] -->|HTTPS request| API[API / Web Server]
 API -->|Query / transaction| DB[(Database)]
 DB -->|Result| API
 API -->|HTTP response / JSON| C
```
The client communicates with server endpoints through APIs. The server validates requests, applies business rules and accesses persistent data. Authentication, authorization, input validation and encrypted transport protect the flow.
