import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished People Brand experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Greater China People Brand Perspective<\/title>/i);
  assert.match(html, /Bring/);
  assert.match(html, /to life—across every career journey/);
  assert.match(html, /A CANDID SELF-ASSESSMENT/);
  assert.match(html, /be-opening-film-optimized\.mp4/);
  assert.match(html, /FROM PROMISE TO VALUE/);
  assert.match(html, /Campaign → Relationship → Better experience/);
  assert.match(html, /Begin\.<br\/>Belong\.<br\/>Become\./);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps bilingual strategy, interaction labels and core assets in place", async () => {
  const [page, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /贯穿每一段职业旅程/);
  assert.match(page, /language === "zh" \? "，"/);
  assert.match(page, /className="hero-title-second-line">贯穿每一段职业旅程。/);
  assert.match(page, /雇主价值主张贯穿完整的人才旅程/);
  assert.match(page, /以及离开后保持联系/);
  assert.doesNotMatch(page, /离开后继续保持联系/);
  assert.match(page, /className="hero-title-logo"/);
  assert.match(page, /assetPath\("\/brand\/be-tm-coral\.png"\)/);
  assert.match(page, /alt=\{text\.heroAccent\}/);
  assert.match(page, /自我审视/);
  assert.match(page, /招聘活动 → 持续关系 → 体验优化/);
  assert.match(page, /valueChain:\s*\[/);
  assert.match(page, /aria-label=\{text\.valueChainLabel\}/);
  assert.match(page, /role="tablist"/);
  assert.match(page, /tabIndex=\{0\}/);
  assert.match(page, /className="closing-brand-lockup"/);
  assert.match(page, /Begin\.<br \/>Belong\.<br \/>Become\./);
  assert.match(layout, /Greater China People Brand Perspective/);

  await Promise.all([
    access(new URL("../public/brand/be-tm-coral.png", import.meta.url)),
    access(new URL("../public/brand/bonvoy-path-connector.png", import.meta.url)),
    access(new URL("../public/brand/be-opening-film-optimized.mp4", import.meta.url)),
    access(new URL("../public/brand/be-opening-film-poster.jpg", import.meta.url)),
    access(new URL("../public/images/hero-begin-exterior.png", import.meta.url)),
  ]);
});
