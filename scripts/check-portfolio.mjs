import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = path => readFileSync(path, "utf8");
const base = ".next/server/app/";
const pages = [...read(base+"sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
const titles = new Set();
const home = read(base+"index.html");
assert.ok(pages.includes("/") && pages.includes("/contact"));
const projects = pages.filter(p => p.startsWith("/projects/"));
assert.ok(projects.length >= 3);
for (const page of pages) {
  const html = read(base + (page === "/" ? "index" : page.slice(1)) + ".html");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), "Missing or duplicate title on "+page);
  titles.add(title);
  const card = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(card, "No sharing card on "+page);
  const file = new URL(card).pathname;
  if (projects.includes(page)) assert.equal(file, "/social/"+page.split("/").pop()+".png");
  const png = readFileSync("public"+file);
  assert.equal(png.readUInt32BE(16),1200);
  assert.equal(png.readUInt32BE(20),630);
  for (const [,attr,value] of html.matchAll(/\b(href|src|poster)="(\/[^"]*)"/g)) {
    if (value.startsWith("/_next/")) continue;
    const target = value.split(/[?#]/)[0];
    assert.ok(pages.includes(target) || existsSync("public"+target) || existsSync(base+target.slice(1)+".body"), page+" broken "+attr+" "+value);
  }
}
for(const [,asset] of read("src/data/projects.ts").matchAll(/"(\/(?:images|videos)\/[^"]+)"/g))
  assert.ok(existsSync("public"+asset), asset);
assert.equal([...home.matchAll(/class="project-open"/g)].length,4);
assert.ok(!existsSync("public/resume/Aniket_Thakur_Resume.pdf"));
console.log("Verified", pages.length, "pages and", projects.length, "project cards");
