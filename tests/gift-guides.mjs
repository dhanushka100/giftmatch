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
  assert.match(body, /<title>Giftly (?:–|\|) Free Gift Finder/);
  assert.match(body, /id="gift-finder-access"[^>]*data-nosnippet/);
  assert.ok(links(body).includes("/birthday-gift-ideas"));
  assert.ok(links(body).includes("/gifts"));
});

test("birthday search promises match the gifts and budget shortcuts in the public HTML", () => {
  const body = html("/birthday-gift-ideas");
  const headings = [...body.matchAll(/<h4\b[^>]*>([^<]+)<\/h4>/g)].map(match => match[1]);
  assert.equal(new Set(headings).size, 12);
  assert.ok(body.includes("<title>" + headings.length + " Thoughtful Birthday Gifts for Friends &amp; Family | Giftly</title>") || body.includes("<title>" + headings.length + " Thoughtful Birthday Gifts for Friends & Family | Giftly</title>"));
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

test("new guide covers match their social metadata and sitemap entries", () => {
  const covers = [["/", "gift-finder"], ["/gifts-for-her", "for-her"], ["/gifts-under-25", "under-25"]];
  for (const [path, slug] of covers) {
    const src = "/guides/" + slug + ".webp";
    const body = html(path);
    const photo = [...body.matchAll(/<img\b[^>]*>/g)].map(m => m[0]).find(tag => tag.includes('src="' + src + '"'));
    assert.ok(photo && existsSync("public" + src), path);
    assert.match(photo, /alt="[^"]+"/);
    assert.match(photo, /width="900" height="600"/);
    for (const key of ["og:image", "twitter:image"]) {
      assert.ok(body.includes('"' + key + '" content="' + origin + src + '"'), key + " " + path);
    }
    const entry = xml.split("<url>").find(item => item.includes("<loc>" + origin + path + "</loc>"));
    assert.ok(entry?.includes("<image:loc>" + origin + src + "</image:loc>"), path);
  }
});

test("each guide card displays a local, lazy-loaded photo", () => {
  for (const path of ["/", "/birthday-gift-ideas"]) {
    const thumbnails = [...html(path).matchAll(/<img\b[^>]*>/g)]
      .map(m => m[0]).filter(tag => tag.includes('loading="lazy"'));
    const photos = thumbnails.map(tag => tag.match(/src="(\/guides\/[^"]+\.webp)"/)?.[1]);
    assert.ok(photos.length >= (path === "/" ? 8 : 16), path);
    assert.equal(new Set(photos).size, photos.length);
    for (const src of photos) assert.ok(src && existsSync("public" + src), src);
  }
});

test("New Year host guide is linked from the journal, homepage, and budget planner", () => {
  const path = "/blog/new-years-host-gifts-under-25";
  assert.ok(pages.includes(path));
  for (const source of ["/", "/blog", "/gift-budget-planner"]) {
    assert.ok(links(html(source)).includes(path), source);
  }
  const body = html(path);
  assert.match(body, /<title>[^<]*2027[^<]*<\/title>/);
  assert.ok(body.includes("$20 purchase limit") && body.includes("keep $5"));
  assert.ok(links(body).includes("/gift-budget-planner"));
  assert.ok(links(body).includes("/blog/valentines-day-gifts-under-50"));
});
