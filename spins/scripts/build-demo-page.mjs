// Builds the demo as ONE self-contained HTML file (JS, CSS and fonts inlined) for
// hosts that only take a single page, e.g. a claude.ai artifact.
// Usage: npm run build:demo-page  →  dist-demo/spins-demo.html
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

execSync("npx vite build --outDir dist-demo/build --emptyOutDir", {
  stdio: "inherit",
  env: { ...process.env, SPINS_BASE: "./", VITE_DEMO_ONLY: "true" },
});

const root = "dist-demo/build";
const html = readFileSync(join(root, "index.html"), "utf8");
const jsPath = html.match(/<script type="module" crossorigin src="\.\/([^"]+)"/)[1];
const cssPath = html.match(/<link rel="stylesheet" crossorigin href="\.\/([^"]+)"/)[1];

let css = readFileSync(join(root, cssPath), "utf8");
// Keep only the woff2 sources (every current browser) and inline them.
css = css.replace(/,\s*url\([^)]+\.woff\)\s*format\(["']woff["']\)/g, "");
css = css.replace(/url\(([^)]+\.woff2)\)/g, (_, rel) => {
  const file = join(root, dirname(cssPath), rel.replace(/^\.\//, ""));
  return `url(data:font/woff2;base64,${readFileSync(file).toString("base64")})`;
});

const js = readFileSync(join(root, jsPath), "utf8").replace(/<\/script/gi, "<\\/script");

const page = `<title>Spins Demo</title>
<meta name="description" content="Spins — ad-free Spotify listening stats (demo with made-up data)." />
<style>${css}</style>
<div id="root"></div>
<script type="module">${js}</script>
`;
mkdirSync("dist-demo", { recursive: true });
writeFileSync("dist-demo/spins-demo.html", page);
console.log(`dist-demo/spins-demo.html  ${(page.length / 1024).toFixed(0)} KB`);
