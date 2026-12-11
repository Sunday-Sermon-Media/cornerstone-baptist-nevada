// Prerender the two pages into the built HTML so crawlers see real content.
import { createServer } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
try {
  const { renderHome, renderPrivacy } = await server.ssrLoadModule("/src/entry-server.tsx");
  for (const [file, html] of [["dist/index.html", renderHome()], ["dist/privacy/index.html", renderPrivacy()]]) {
    const t = readFileSync(file, "utf8");
    if (!t.includes("<!--ssr-outlet-->")) throw new Error("outlet marker missing in " + file);
    writeFileSync(file, t.replace("<!--ssr-outlet-->", html));
    console.log("prerendered", file);
  }
} finally { await server.close(); }
