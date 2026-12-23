// After next build, run with Node 22.18+ or 24 using node --test tests/*.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { collections, limits } from "../lib/quick-picks.ts";

const home = readFileSync(".next/server/app/index.html", "utf8");
const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");

test("the public finder renders before the optional account dialog", () => {
  const form = home.match(/<form [^>]*aria-label="Quick gift finder"[^>]*>.*?<\/form>/s)?.[0];
  assert.ok(form);
  assert.equal((home.match(/<h1[ >]/g) ?? []).length, 1);
  assert.equal((form.match(/<select[ >]/g) ?? []).length, 2);
  assert.ok(home.indexOf(form) < home.indexOf('<dialog id="gift-finder-access"'));
  assert.match(home, /<dialog id="gift-finder-access"[^>]*data-nosnippet/);
  assert.doesNotMatch(home, /<dialog [^>]*\bopen[ =>]/);
  assert.match(home, /Continue as guest/);
  assert.match(home, /Continue with Google/);
  assert.match(home, /Forgot password/);
  for (const key of [...Object.keys(collections), ...limits]) {
    assert.ok(form.includes('value="' + key + '"'), String(key));
  }
});

test("all 15 combinations have three different ideas below their limit and a published guide", () => {
  assert.deepEqual(limits, [15, 25, 50]);
  assert.equal(Object.keys(collections).length, 5);
  const seen = new Set();
  for (const selection of Object.values(collections)) {
    assert.ok(sitemap.includes("<loc>https://www.giftly.site" + selection.guide + "</loc>"), selection.guide);
    for (const limit of limits) {
      const ideas = selection.ideas[limit];
      assert.equal(ideas.length, 3);
      for (const [price, title, tip] of ideas) {
        assert.ok(Number.isFinite(price) && price >= 0 && price < limit, title);
        assert.ok(title.trim() && tip.trim());
        assert.ok(!seen.has(title), title);
        seen.add(title);
      }
    }
  }
  assert.equal(seen.size, 45);
});
