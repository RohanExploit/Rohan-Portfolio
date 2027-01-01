// T0 checks on the source. No packages needed: node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)]
  );
const read = (file) => readFileSync(file, "utf8");
const sources = [...walk("app"), ...walk("lib")].filter((f) =>
  /\.tsx?$/.test(f)
);
const pages = sources.filter((f) => f.endsWith("page.tsx"));

test("contact form never claims a message was sent", () => {
  const source = read("app/contact/page.tsx");
  assert.doesNotMatch(source, /Simulate form submission|Message Sent/);
  assert.match(source, /mailto:|fetch\(/);
});

test("every internal link and public file exists", () => {
  const missing = [];
  for (const file of sources) {
    for (const [, raw] of read(file).matchAll(
      /["'`](\/[a-z][\w./-]*)["'`#]/g
    )) {
      const path = raw.replace(/\/$/, "");
      if (file.includes("sitemap")) continue;
      const found =
        existsSync(join("public", path)) ||
        existsSync(join("app", path, "page.tsx"));
      if (!found) missing.push(`${file}: ${raw}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("site images are resized, not sent at full size", () => {
  const offenders = sources.filter(
    (f) => !f.includes("github-") && /^\s*unoptimized\s*$/m.test(read(f))
  );
  assert.deepEqual(offenders, []);
});

test("every page has its own title", () => {
  const untitled = pages.filter((page) => {
    if (page === join("app", "page.tsx")) return false;
    const layout = join(dirname(page), "layout.tsx");
    const source = read(page) + (existsSync(layout) ? read(layout) : "");
    return !/export const metadata[^=]*=\s*{\s*title:/.test(source);
  });
  assert.deepEqual(untitled, []);
});

test("page titles don't repeat the name that the template adds", () => {
  const repeated = pages.filter((f) =>
    /title: ".*- Rohan Gaikwad"/.test(read(f))
  );
  assert.deepEqual(repeated, []);
});

test("canonical address follows each page", () => {
  assert.match(read("app/layout.tsx"), /canonical: "\.\/"/);
});

test("theme colours used in classes are defined", () => {
  const css = read("app/globals.css");
  const names = [
    "text-tertiary",
    "accent-dark",
    "on-accent",
    "github-green-dark",
    "warning",
  ];
  const used = names.filter((name) =>
    sources.some((f) =>
      new RegExp(`(text|bg|to|border)-${name}\\b`).test(read(f))
    )
  );
  const undefinedNames = used.filter(
    (name) => !css.includes(`--color-${name}:`)
  );
  assert.deepEqual(undefinedNames, []);
});

test("a project's code link goes to a repo, not to the profile", () => {
  assert.doesNotMatch(
    read("lib/portfolio-data.ts"),
    /github:\s*"https:\/\/github\.com\/[\w-]+\/?"/
  );
});

test("the site may frame its own PDF", () => {
  assert.doesNotMatch(
    read("next.config.mjs"),
    /"X-Frame-Options", value: "DENY"/
  );
});
