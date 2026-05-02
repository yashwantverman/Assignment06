**First**, I used React so it is easy to swap between pages. 
I don't have to write the Header and Footer on every page 
because React allows me to create reusable components.

**Second**, I used Tailwind CSS which makes it easy to style 
the components directly in JSX without writing a separate CSS 
file, and it also helps to visualize how the UI will look.

# Assignment 06 — Simple Web Server with Node.js

## ⚙️ How the Server Works (`server.js`)

### 1. Creating the Server

```js
import http from "http";

const server = http.createServer(requestHandler);
server.listen(3000);
```
- `http.createServer()` creates the server
- Every request from the browser triggers `requestHandler()`
- The server listens on **port 3000**

### 2. Request Handler — How Routing Works

```js
function requestHandler(req, res) {
  const url = req.url;      // e.g. "/home", "/about"
  const method = req.method; // e.g. "GET", "POST"
```

Every time the browser makes a request, Node.js gives us:
- `req.url` → what path the browser is asking for
- `req.method` → GET, POST etc.
- `res` → the response object used to send data back

---

### 3. Serving the React Build Files

```js
// If URL is "/" serve index.html
// If URL has no extension (e.g. /home, /about) → serve index.html
// React Router then handles which component to show

let filePath = path.join(__dirname, "dist", url === "/" ? "index.html" : url);

if (!path.extname(filePath)) {
  filePath = path.join(__dirname, "dist", "index.html");
}
```

**Why always serve `index.html`?**
Because React is a Single Page Application (SPA):
- The browser loads `index.html` once
- React Router reads the URL (`/home`, `/about` etc.)
- React shows the correct component without reloading the page

---

### 4. Content-Type Headers

```js
const types = {
  ".html": "text/html",
  ".js":   "application/javascript",
  ".css":  "text/css",
  ".png":  "image/png",
  ".jpg":  "image/jpeg",
  ".svg":  "image/svg+xml",
};
res.writeHead(200, { "Content-Type": types[ext] });
```

The server tells the browser **what type of file** it is sending so the browser knows how to handle it.

---

### 5. HTTP Status Codes

| Status Code | When It Is Sent |
|---|---|
| `200 OK` | File found and sent successfully |
| `404 Not Found` | File does not exist |

---

### 6. CORS Headers

```js
res.setHeader("Access-Control-Allow-Origin", "*");
res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
res.setHeader("Access-Control-Allow-Headers", "Content-Type");
```
This is very important to understant :- "These headers allow the React dev server (port 5173) to talk to the Node.js server (port 3000) during development without getting blocked by the browser".

---

### 7. Graceful Shutdown

```js
process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});
```

When you press `Ctrl+C`, the server closes cleanly instead of crashing.

---

## ⚛️ How React Works in This Project

All pages are nested inside `Layout` — so every page automatically gets the Header and Footer.


## 🚀 How to Run the Project

### Step 1 — Install Dependencies
```bash
npm install
```

### Step 2 — Build React into `dist/`
```bash
npm run build
```
This converts all JSX → plain HTML/JS/CSS that Node.js can serve.

### Step 3 — Start the Server
```bash
node server.js
```

### Step 4 — Open in Browser
```
http://localhost:3000/          ← Home page
http://localhost:3000/about     ← About page
http://localhost:3000/service   ← Service page
http://localhost:3000/contactUs ← Contact page
http://localhost:3000/anything  ← React handles unknown routes
```

---

## 🔁 Development Mode (Two Terminals)

If you want **hot reload** while editing code:

```bash
# Terminal 1 — Backend
node server.js
# Runs at http://localhost:5000

# Terminal 2 — Frontend with hot reload
npm run dev
# Runs at http://localhost:3000
```

> In dev mode, Vite serves React directly with live reload. You do not need to run `npm run build` every time you make a change.



*Assignment 06 — Node.js Web Server | TuteDude*
