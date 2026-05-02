import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const PORT = 3000;

// Needed because __dirname doesn't exist in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper: serve a file
function serveFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }

    // Set correct Content-Type
    const ext = path.extname(filePath);
    const types = {
      ".html": "text/html",
      ".js":   "application/javascript",
      ".css":  "text/css",
      ".png":  "image/png",
      ".jpg":  "image/jpeg",
      ".svg":  "image/svg+xml",
      ".ico":  "image/x-icon",
    };

    res.writeHead(200, { "Content-Type": types[ext] || "text/plain" });
    res.end(data);
  });
}

function requestHandler(req, res) {
  const url = req.url;
  const method = req.method;

  console.log(`[${new Date().toISOString()}]  ${method}  ${url}`);

  // ── API Routes ──────────────────────────────────────────────
  if (url === "/api/status" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Server is running!" }));
    return;
  }

  // ── Serve React build files ─────────────────────────────────
  let filePath = path.join(__dirname, "dist", url === "/" ? "index.html" : url);

  // If no extension → it's a React route → serve index.html
  // (React Router will handle the route on the frontend)
  if (!path.extname(filePath)) {
    filePath = path.join(__dirname, "dist", "index.html");
  }

  serveFile(filePath, res);
}

const server = http.createServer(requestHandler);

server.listen(PORT, () => {
  console.log(`\n✅  Everything running at http://localhost:${PORT}\n`);
});

process.on("SIGINT", () => {
  console.log("\n🛑  Server shutting down…");
  server.close(() => process.exit(0));
});