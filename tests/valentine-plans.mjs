import { test } from "node:test";
import assert from "node:assert/strict";
import { budgets, styles, plans, matchingPlans, extraReserve, planText } from "../app/blog/[slug]/valentine-plans.ts";
test("12 unique plans with complete actionable checklists", () => {
  assert.equal(plans.length, 12);
  assert.equal(new Set(plans.map(p => p.id)).size, 12);
  for (const plan of plans) {
    assert.ok(styles.includes(plan.style));
    assert.ok(Number.isInteger(plan.cap) && plan.cap >= 0 && plan.cap <= 40);
    assert.equal(plan.steps.length, 3);
    assert.ok(plan.steps.every(step => step.length > 10));
  }
});
test("every budget and preference returns only affordable plans", () => {
  for (const budget of budgets) for (const style of styles) {
    const matches = matchingPlans(budget, style);
    assert.ok(matches.length > 0, "$" + budget + " " + style);
    assert.ok(matches.every(p => p.cap + extraReserve(budget) <= budget));
    assert.ok(matches.every(p => style === "Any idea" || p.style === style));
  }
  assert.equal(matchingPlans(15, "Any idea").length, 4);
  assert.equal(matchingPlans(25, "Any idea").length, 8);
  assert.equal(matchingPlans(50, "Any idea").length, 12);
});
test("copied plan includes spending limit, reserve, steps and canonical URL", () => {
  const plan = matchingPlans(25, "Long distance").at(-1);
  const text = planText(plan, 25);
  assert.match(text, /Total budget: \$25 USD/);
  assert.match(text, /Remaining for extras: \$5/);
  assert.ok(plan.steps.every(step => text.includes(step)));
  assert.ok(text.includes("https://www.giftly.site/blog/valentines-day-gifts-under-50"));
});

test("built Valentine guide exposes the planner without changing its canonical URL", async () => {
  const { readFileSync } = await import("node:fs");
  const body = readFileSync(".next/server/app/blog/valentines-day-gifts-under-50.html", "utf8");
  const homepage = readFileSync(".next/server/app/index.html", "utf8");
  const birthday = readFileSync(".next/server/app/blog/birthday-gifts-for-mom.html", "utf8");
  assert.ok(homepage.includes('href="/blog/valentines-day-gifts-under-50#valentine-finder"'));
  assert.ok(body.includes('id="valentine-finder"'));
  assert.ok(body.replace(/<!--.*?-->/g, "").includes("8 plans match"));
  assert.ok(body.includes('rel="canonical" href="https://www.giftly.site/blog/valentines-day-gifts-under-50"'));
  assert.equal((body.match(/<h1[ >]/g) || []).length, 1);
  assert.ok(!birthday.includes('id="valentine-finder"'));
});
