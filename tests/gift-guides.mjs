// Run after next build with: node --test tests/gift-guides.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const output = ".next/server/app";
const origin = "https://www.giftly.site";
const xml = readFileSync(output + "/sitemap.xml.body", "utf8");
const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => new URL(value).pathname);
const guides = pages.filter(path => path.startsWith("/blog/"));
const html = path => readFileSync(output + (path === "/" ? "/index" : path) + ".html", "utf8");
const links = body => [...body.matchAll(/<a\b[^>]*?href="([^"]+)"/g)].map(match => match[1]);
const hubs = ["/blog", "/birthday-gift-ideas", "/gifts-for-him", "/christmas-gift-ideas"];

test("public guides render in HTML and use their own canonical URLs", () => {
  assert.ok(guides.length >= 27);
  assert.equal(new Set(pages).size, pages.length);
  const journalLinks = new Set(links(html("/blog")));
  const frontLinks = new Set(links(html("/")));
  for (const path of guides) {
    assert.ok(journalLinks.has(path) && frontLinks.has(path), path);
  }
  for (const path of [...hubs, ...guides]) {
    const body = html(path);
    assert.equal((body.match(/<h1[ >]/g) || []).length, 1, path);
    assert.ok(body.includes('rel="canonical" href="' + origin + path + '"'), path);
    assert.doesNotMatch(body, /<meta name="robots"[^>]*noindex/i);
    for (const href of links(body).filter(url => url.startsWith("/"))) {
      assert.ok(pages.includes(href.split(/[?#]/)[0]), path + " links to " + href);
    }
  }
});

test("each article receives a contextual link and offers three distinct next reads", () => {
  const referenced = new Set();
  for (const path of guides) {
    const related = html(path).split('<section aria-labelledby="related"')[1].split("</section>")[0];
    const targets = links(related);
    assert.equal(new Set(targets).size, 3, path);
    for (const target of targets) {
      assert.ok(guides.includes(target) && target !== path, path + " → " + target);
      referenced.add(target);
    }
  }
  assert.deepEqual(guides.filter(path => !referenced.has(path)), []);
});

test("article art, metadata and schema reference the same published asset", () => {
  for (const path of guides) {
    const body = html(path);
    const src = "/guides/" + path.slice("/blog/".length) + ".webp";
    assert.ok(existsSync("public" + src), src);
    assert.ok(body.includes('src="' + src + '"'), path);
    assert.ok(xml.includes("<image:loc>" + origin + src + "</image:loc>"), path);
    assert.ok(body.includes('property="og:image" content="' + origin + src + '"'), path);
    const schema = JSON.parse(body.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
    assert.equal(schema[0].image, origin + src);
    assert.equal(schema[0].mainEntityOfPage, origin + path);
  }
});

test("the homepage introduces the gift finder and keeps account controls out of snippets", () => {
  const body = html("/");
  const site = JSON.parse(body.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(site["@type"], "WebSite");
  assert.equal(site.url, origin + "/");
  assert.equal(site.name, "Giftly");
  assert.match(body, /<title>Giftly \| Free Gift Finder/);
  assert.match(body, /id="gift-finder-access"[^>]*data-nosnippet/);
  assert.ok(links(body).includes("/birthday-gift-ideas"));
  assert.ok(links(body).includes("/gifts"));
});

test("birthday search promises match the gifts and budget shortcuts in the public HTML", () => {
  const body = html("/birthday-gift-ideas");
  const headings = [...body.matchAll(/<h4\b[^>]*>([^<]+)<\/h4>/g)].map(match => match[1]);
  assert.equal(new Set(headings).size, 12);
  assert.ok(body.includes("<title>" + headings.length + " Birthday Gift Ideas for $15, $30 or $60 | Giftly</title>"));
  assert.match(body, /<h1[^>]*>12 birthday gift ideas for \$15, \$30 or \$60<\/h1>/);
  for (const amount of [15, 30, 60]) {
    const id = "budget-" + amount;
    assert.ok(links(body).includes("#" + id), id);
    const group = body.split('id="' + id + '"')[1].split("</section>")[0];
    assert.equal((group.match(/<h4\b/g) || []).length, 4);
    for (const name of ["Best friend", "Partner", "Mom", "Dad"]) assert.ok(group.includes(">" + name + "<"));
  }
});

test("landing pages have distinct descriptions and one canonical per URL", () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of ["/", ...hubs, ...guides]) {
    const body = html(path);
    const title = body.match(/<title>([^<]+)<\/title>/)[1];
    const description = body.match(/<meta name="description" content="([^"]+)"/)[1];
    assert.equal((body.match(/rel="canonical"/g) || []).length, 1, path);
    const canonical = body.match(/rel="canonical" href="([^"]+)"/)[1];
    assert.equal(new URL(canonical).href, new URL(path, origin).href, path);
    assert.ok(!titles.has(title) && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
  }
});
