import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import sitemap from "../src/app/sitemap";
import { subServices } from "../src/data/subservices";
import { BASE_URL, createProfilePageSchema } from "../src/lib/seo/schema";

test("sitemap includes every specialist service and only public local URLs", async () => {
  const rows = await sitemap();
  const paths = new Set(rows.map(({ url }) => {
    assert.equal(new URL(url).origin, BASE_URL);
    return new URL(url).pathname;
  }));
  assert.equal(paths.size, rows.length);
  for (const path of paths) assert.doesNotMatch(path, /^\/(admin|api|proposal|dev|support\/client-portal)(\/|$)/);
  assert.ok(paths.has("/resources/website-buyer-guide"));
  for (const service of subServices) {
    const path = "/services/" + service.slug;
    assert.ok(paths.has(path));
    assert.ok(existsSync("src/app" + path + "/page.tsx"));
  }
});

test("published service answers match the full text export", () => {
  const full = readFileSync("public/llms-full.txt", "utf8");
  for (const { faqs } of subServices) {
    assert.equal(new Set(faqs.map(f => f.q)).size, faqs.length);
    for (const { q, a } of faqs) assert.ok(full.includes(`### ${q}\n${a}`), q);
  }
});

test("founder image and downloads exist and the old title-only stubs are gone", () => {
  const image = createProfilePageSchema().mainEntity.image;
  assert.ok(existsSync("public" + new URL(image).pathname));
  for (const name of ["resume", "jayant_systems_company_profile", "jayant_systems_portfolio"]) {
    const pdf = readFileSync("public/" + name + ".pdf");
    assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    assert.ok(pdf.length > 1000);
  }
});
