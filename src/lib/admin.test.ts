import assert from "node:assert/strict";
import { test } from "node:test";
import { defaultHero, parseContent, pickFirst } from "./contentTypes.ts";
import { createSession, same, validSession } from "./session.ts";

const media = "https://x.supabase.co/storage/v1/object/public/media/";
const form = (values: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(values)) f.set(k, v);
  return f;
};
const news = { "title.fr": "Été à Paris !", topic: "freedom", image: `${media}a.jpg`, date: "2026-01-02" };

test("session: valid until it expires, only with its own secret", () => {
  const token = createSession("s", 0);
  assert.ok(validSession(token, "s", 1));
  assert.ok(!validSession(token, "other", 1));
  assert.ok(!validSession(token, "s", 8 * 86_400_000));
  assert.ok(!validSession(`9${token}`, "s", 1));
  for (const bad of [undefined, "", ".", "1."]) assert.ok(!validSession(bad, "s", 0));
  assert.ok(same("a", "a") && !same("a", "ab"));
});

test("form: becomes a row with a slug and clean paragraphs", () => {
  const result = parseContent("news", form({ ...news, "body.fr": "a\r\n\r\n \r\nb\r\nc\r\n" }), media);
  assert.ok("row" in result);
  assert.equal(result.row.slug, "ete-a-paris");
  assert.deepEqual(result.row.data.body, { fr: "a\n\nb\nc", en: "", bn: "" });
});

test("form: a Bengali-only title still gets an address", () => {
  const result = parseContent("news", form({ ...news, "title.fr": "", "title.bn": "সংবাদ" }), media);
  assert.ok("row" in result && result.row.slug);
});

test("homepage: accepts only our own photos", () => {
  const f = form({});
  assert.ok("error" in parseContent("homepage", f, media));
  f.append("hero", defaultHero[0]);
  f.append("hero", `${media}a.jpg`);
  const result = parseContent("homepage", f, media);
  assert.ok("row" in result);
  assert.equal(result.row.slug, "homepage");
  assert.deepEqual(result.row.data.hero, [defaultHero[0], `${media}a.jpg`]);
  f.append("hero", "https://evil.example/a.jpg");
  assert.ok("error" in parseContent("homepage", f, media));
});

test("gallery: a folder holds more photos than the homepage", () => {
  const f = form({ "title.en": "Iftar 2026" });
  assert.ok("error" in parseContent("galleryImage", f, media));
  for (let i = 0; i < 19; i++) {
    f.append("images", `${media}${i}.jpg`);
    f.append("hero", `${media}${i}.jpg`);
  }
  const result = parseContent("galleryImage", f, media);
  assert.ok("row" in result && result.row.slug === "iftar-2026");
  assert.equal((result.row.data.images as string[]).length, 19);
  assert.ok("error" in parseContent("homepage", f, media));
});

test("pick: goes first, and a missing one changes nothing", () => {
  const items = ["a", "b", "c"].map((id) => ({ id }));
  const ids = (id?: string) => pickFirst(items, id).map((x) => x.id).join("");
  assert.deepEqual([ids(), ids("c"), ids("gone")], ["abc", "cab", "abc"]);
});

test("draft: may be unfinished, never unsafe", () => {
  const result = parseContent("news", form({}), media, true);
  assert.ok("row" in result && result.row.date === null);
  assert.ok("error" in parseContent("news", form({ image: "https://evil.example/a.jpg" }), media, true));
  assert.ok("error" in parseContent("resource", form({ link: "javascript:alert(1)" }), media, true));
  assert.ok("error" in parseContent("news", form({ date: "tomorrow" }), media, true));
});

test("form: refuses missing or unsafe values", () => {
  for (const change of [{ "title.fr": " " }, { topic: "x" }, { image: "https://evil.example/a.jpg" }, { date: "" }])
    assert.ok("error" in parseContent("news", form({ ...news, ...change }), media), JSON.stringify(change));
  assert.ok("error" in parseContent("resource", form({ "title.fr": "a", link: "javascript:alert(1)" }), media));
});
