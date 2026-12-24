import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import nextConfig from "../next.config.mjs";

const root = ".next/server/app";
const pages = new Map([
  ["/", "index.html"],
  ["/works", "works.html"],
  ["/about", "about.html"],
]);
for (const file of readdirSync(root + "/projects")) {
  if (file.endsWith(".html"))
    pages.set("/projects/" + file.slice(0, -5), "projects/" + file);
}

function read(path) {
  assert.ok(pages.has(path), "Unknown page " + path);
  return readFileSync(root + "/" + pages.get(path), "utf8");
}

function checkLink(href, source) {
  const url = new URL(href, "https://portfolio.test" + source);
  if (url.origin !== "https://portfolio.test") return;
  if (
    url.pathname.startsWith("/logos/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/showcase/")
  ) {
    assert.ok(existsSync("public" + url.pathname), href);
    return;
  }
  const html = read(url.pathname);
  if (url.hash)
    assert.ok(html.includes('id="' + url.hash.slice(1) + '"'), href);
}

test("old URLs lead to existing pages and sections", async () => {
  for (const { destination } of await nextConfig.redirects())
    checkLink(destination, "/");
});

test("all case studies are discoverable from Works", () => {
  const works = read("/works");
  assert.ok(pages.size > 2);
  for (const path of pages.keys()) {
    if (path.startsWith("/projects/"))
      assert.ok(works.includes('href="' + path + '"'), path);
  }
});

for (const path of pages.keys()) {
  test(path + " has one main heading and valid local links and images", () => {
    const html = read(path);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
    for (const [, href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g))
      checkLink(href, path);
    for (const [, src] of html.matchAll(/<img\s[^>]*?src="([^"]+)"/g)) {
      const url = new URL(src, "https://portfolio.test");
      checkLink(url.searchParams.get("url") || src, path);
    }
  });
}
test("landing page previews autoplay muted, inline and on a loop", () => {
  const videos = read("/").match(/<video\b[^>]*>/gi) ?? [];
  assert.ok(videos.length > 0);
  for (const tag of videos) {
    for (const attribute of ["autoplay", "muted", "playsinline", "loop"]) {
      assert.match(tag, new RegExp(`\\s${attribute}(?:=|\\s|>)`, "i"));
    }
  }
});

test("every site has recordings and posters for both sizes and a detail still", () => {
  const html = read("/");
  for (const [key, screen] of Object.entries({
    hok: "shop",
    savi: "work",
    tyrannus: "detail",
    mojito: "menu",
  })) {
    const base = "/showcase/" + key;
    checkLink(base + "-" + screen + ".webp", "/");
    for (const suffix of ["", "-wide"]) {
      assert.ok(html.includes(base + suffix + ".webp"));
      const film = readFileSync("public" + base + suffix + ".mp4");
      assert.equal(film.toString("ascii", 4, 8), "ftyp");
      assert.ok(film.indexOf("moov") > 0);
      assert.ok(film.indexOf("moov") < film.indexOf("mdat"));
    }
  }
});

test("each reel opens its own project story with both recordings", () => {
  const home = read("/");
  const links = [
    ...home.matchAll(/<a\s[^>]*?aria-label="Preview [^"]+"[^>]*>/g),
  ].map(([tag]) => tag.match(/href="([^"]+)"/)?.[1]);
  const destinations = new Set(links);
  assert.equal(destinations.size, 4);
  for (const path of destinations) {
    assert.equal(links.filter((item) => item === path).length, 2);
    const story = read(path);
    const clips = story.match(/<video\b[^>]*>/gi) ?? [];
    assert.ok(clips.length >= 2, path);
    for (const clip of clips) {
      for (const attribute of ["autoplay", "muted", "playsinline", "loop"])
        assert.match(clip, new RegExp("\\s" + attribute + "(?:=|\\s|>)", "i"));
      for (const attr of ["src", "poster"]) {
        const asset = clip.match(new RegExp(attr + '="([^"]+)"'))?.[1];
        assert.ok(asset);
        checkLink(asset, path);
      }
    }
  }
});

test("every direct project page includes close and navigation controls", () => {
  const paths = [...pages.keys()].filter((path) =>
    path.startsWith("/projects/"),
  );
  assert.equal(paths.length, 7);
  for (const path of paths) {
    const story = read(path);
    for (const label of ["Close project", "Next project", "Previous project"])
      assert.ok(story.includes('aria-label="' + label + '"'), path);
    assert.match(story, /aria-keyshortcuts="Backspace Delete Escape"/);
    assert.match(story, /<article\b/);
    const hero = story.match(/<article\b[^>]*>\s*<section\b[^>]*>(.*?)<\/section>/s)?.[1];
    assert.ok(hero, path);
    assert.ok(hero.includes('aria-label="Tools"'), path);
    assert.ok(!hero.includes(">Tools</p>"), path);
    assert.ok(!story.includes(">Tools</h2>"), path);
  }
});

test("public project repositories and AgentPay details are rendered", () => {
  for (const [path, repo] of [
    ["/projects/hok", "https://github.com/Dannybouy/hokecommerce"],
    ["/projects/mojito", "https://github.com/Dannybouy/mojito-landing"],
    ["/projects/savi-design-studio", "https://github.com/Dannybouy/savidesignstudio"],
    ["/projects/bank-of-anthos", "https://github.com/Dannybouy/group-3-hackathon"],
  ]) {
    const story = read(path);
    assert.ok(story.includes('href="' + repo + '"'), path);
  }
  const agentPay = read("/projects/agentpay");
  for (const term of ["AgentPay", "Golang", "Nomba", "Paystack", "Bachs"]) {
    assert.ok(agentPay.includes(term), term);
  }
});

test("the about page renders the draggable photo carousel and compact experiences", () => {
  const aboutHtml = read("/about");
  assert.ok(aboutHtml.includes('data-slot="arc-flow-carousel"'));
  assert.ok(aboutHtml.includes('data-slot="arc-flow-carousel-stage"'));
  for (let i = 1; i <= 8; i += 1) {
    assert.ok(aboutHtml.includes('src="/images/' + i + '.webp"'), `photo ${i}`);
  }
  assert.ok(!aboutHtml.includes("Outside engineering"));
  assert.ok(aboutHtml.includes("Experiences"));
  for (const text of [
    "Jun 2026 – Present",
    "Software Engineer",
    "SEND Freight (YC W20)",
    "Feb – May 2025",
    "Software Engineering Trainee",
    "Moniepoint Group",
  ]) {
    assert.ok(aboutHtml.includes(text), text);
  }
  assert.ok(!aboutHtml.includes("School platform rebuild"));
  assert.ok(!aboutHtml.includes('aria-label="Back to home"'));
  assert.ok(!read("/works").includes('aria-label="Back to home"'));
});

test("the homepage bio includes four paragraphs and all three linked logos", () => {
  const bio = read("/").match(
    /<section[^>]*id="about"[^>]*>(.*?)<\/section>/s,
  )?.[1];
  assert.ok(bio);
  assert.equal((bio.match(/<p\b/g) ?? []).length, 4);
  for (const [logo, href] of [
    ["send.ico", "https://www.ycombinator.com/companies/send"],
    ["tyrannus.webp", "/projects/school-of-tyrannus"],
    ["moniepoint.webp", "/projects/bank-of-anthos"],
  ]) {
    assert.ok(bio.includes('src="/logos/' + logo + '"'));
    assert.ok(bio.includes('href="' + href + '"'));
  }
});
