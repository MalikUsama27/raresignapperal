import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const robots = readFileSync(new URL("../../public/robots.txt", import.meta.url), "utf8");
const groups = robots.split(/\n\s*\n/);

for (const agent of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended"]) {
  test(`${agent} may read public pages but must not crawl admin`, () => {
    const group = groups.find((entry) => entry.split("\n").includes(`User-agent: ${agent}`));
    assert.ok(group, `Missing crawler group for ${agent}`);
    assert.ok(group.split("\n").includes("Allow: /"));
    assert.ok(group.split("\n").includes("Disallow: /admin"));
    assert.ok(group.split("\n").includes("Disallow: /admin/"));
  });
}