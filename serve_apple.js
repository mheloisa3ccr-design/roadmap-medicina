#!/usr/bin/env node
/**
 * serve_apple.js — Servidor HTTP zero-dependências (Node.js) com compressão Gzip em memória para macOS e iOS.
 */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const zlib = require("zlib");
const { exec } = require("child_process");

const ROOT_DIR = __dirname;
const DEFAULT_PORT = Number(process.argv[2]) || 8080;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const COMPRESSIBLE_EXTS = new Set([".html", ".css", ".js", ".json", ".webmanifest", ".svg"]);
const gzipCache = new Map(); // path -> { mtimeMs, gz }

function detectLanIp() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const iface of nets[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "127.0.0.1";
}

const server = http.createServer((req, res) => {
  let urlPath = "/";
  try {
    urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  } catch (_e) {
    res.writeHead(400);
    res.end("Bad Request");
    return;
  }
  const relPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const safePath = path.normalize(path.join(ROOT_DIR, relPath));

  if (!safePath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(safePath, (err, stat) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const target = stat.isDirectory() ? path.join(safePath, "index.html") : safePath;
    fs.stat(target, (tErr, tStat) => {
      if (tErr || !tStat.isFile()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }

      const ext = path.extname(target).toLowerCase();
      const mime = MIME_TYPES[ext] || "application/octet-stream";
      const acceptEnc = String(req.headers["accept-encoding"] || "").toLowerCase();
      const canGzip = COMPRESSIBLE_EXTS.has(ext) && tStat.size >= 1024 && acceptEnc.includes("gzip");

      if (canGzip) {
        const cached = gzipCache.get(target);
        if (cached && cached.mtimeMs === tStat.mtimeMs) {
          res.writeHead(200, {
            "Content-Type": mime,
            "Content-Encoding": "gzip",
            "Vary": "Accept-Encoding",
            "Content-Length": cached.gz.length,
            "Cache-Control": "no-cache",
          });
          res.end(cached.gz);
          return;
        }
      }

      fs.readFile(target, (readErr, data) => {
        if (readErr) {
          res.writeHead(500);
          res.end("Read error");
          return;
        }
        if (canGzip) {
          const gz = zlib.gzipSync(data, { level: 6 });
          if (gz.length < data.length) {
            gzipCache.set(target, { mtimeMs: tStat.mtimeMs, gz });
            res.writeHead(200, {
              "Content-Type": mime,
              "Content-Encoding": "gzip",
              "Vary": "Accept-Encoding",
              "Content-Length": gz.length,
              "Cache-Control": "no-cache",
            });
            res.end(gz);
            return;
          }
        }
        res.writeHead(200, {
          "Content-Type": mime,
          "Content-Length": data.length,
          "Cache-Control": "no-cache",
        });
        res.end(data);
      });
    });
  });
});

function listenOn(port) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && port < DEFAULT_PORT + 15) {
      listenOn(port + 1);
    } else {
      console.error("Erro ao iniciar servidor:", err.message);
      process.exit(1);
    }
  });
  server.listen(port, "0.0.0.0", () => {
    const lanIp = detectLanIp();
    const localUrl = `http://localhost:${port}/`;
    const lanUrl = `http://${lanIp}:${port}/`;
    console.log("================================================================");
    console.log("  Clínica Médica — Servidor Apple (Node.js • Gzip Ativo)");
    console.log("================================================================");
    console.log("  MacBook / Local:    " + localUrl);
    console.log("  iPhone / iPad WiFi: " + lanUrl);
    console.log("  Pressione Ctrl+C para encerrar.");
    console.log("================================================================");
    if (process.platform === "darwin") exec(`open "${localUrl}"`);
    else if (process.platform === "win32") exec(`start "" "${localUrl}"`);
  });
}

listenOn(DEFAULT_PORT);
