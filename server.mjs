import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const apiKey = process.env.GETSONGBPM_API_KEY || "";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function json(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

async function getSongBpm(pathname, res) {
  if (!apiKey) {
    json(res, 400, { error: "GETSONGBPM_API_KEY is not set" });
    return;
  }

  const requestUrl = new URL(pathname, `http://localhost:${port}`);
  const title = requestUrl.searchParams.get("title") || "";
  const artist = requestUrl.searchParams.get("artist") || "";
  if (!title || !artist) {
    json(res, 400, { error: "title and artist are required" });
    return;
  }

  const searchUrl = new URL("https://api.getsong.co/search/");
  searchUrl.searchParams.set("api_key", apiKey);
  searchUrl.searchParams.set("type", "both");
  searchUrl.searchParams.set("lookup", `song:${title} artist:${artist}`);
  searchUrl.searchParams.set("limit", "1");

  const searchResponse = await fetch(searchUrl);
  if (!searchResponse.ok) {
    json(res, searchResponse.status, { error: `GetSongBPM search failed: ${searchResponse.status}` });
    return;
  }

  const searchData = await searchResponse.json();
  const result = Array.isArray(searchData) ? searchData[0] : searchData?.search?.[0] || searchData?.songs?.[0];
  if (!result?.id) {
    json(res, 200, { match: null });
    return;
  }

  const detailUrl = new URL("https://api.getsong.co/song/");
  detailUrl.searchParams.set("api_key", apiKey);
  detailUrl.searchParams.set("id", result.id);
  const detailResponse = await fetch(detailUrl);
  if (!detailResponse.ok) {
    json(res, detailResponse.status, { error: `GetSongBPM detail failed: ${detailResponse.status}` });
    return;
  }

  const detailData = await detailResponse.json();
  json(res, 200, { match: detailData.song || detailData });
}

async function serveFile(pathname, res) {
  const cleanPath = normalize(pathname === "/" ? "/index.html" : pathname).replace(/^(\.\.[/\\])+/, "");
  const filePath = join(root, cleanPath);
  const content = await readFile(filePath);
  res.writeHead(200, { "content-type": mimeTypes[extname(filePath)] || "application/octet-stream" });
  res.end(content);
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || "/", `http://localhost:${port}`);
    if (requestUrl.pathname === "/api/getsongbpm") {
      await getSongBpm(req.url || "", res);
      return;
    }
    await serveFile(requestUrl.pathname, res);
  } catch (error) {
    const status = error?.code === "ENOENT" ? 404 : 500;
    res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
    res.end(status === 404 ? "Not found" : "Server error");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Mix Finder: http://127.0.0.1:${port}`);
  if (!apiKey) console.log("Set GETSONGBPM_API_KEY to enable BPM/key lookup.");
});
