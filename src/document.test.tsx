import { expect, test } from "bun:test";
import { renderDocument } from "./document";

const html = renderDocument({ css: "", clientScriptPath: "/client.js" });
const count = (pattern: RegExp) => html.match(pattern)?.length ?? 0;

test("the page has one h1 and one current job", () => {
  expect(count(/<h1[ >]/g)).toBe(1);
  expect(count(/class="is-now"/g)).toBe(1);
  expect(count(/class="is-ongoing"/g)).toBe(2);
});

test("the source message comes right after the doctype", () => {
  expect(html).toStartWith("<!doctype html>\n<!--\n  You opened the source.");
});

test("both icon rows link to the résumé and name every icon", () => {
  expect(count(/href="\/magnus-ottosson\.pdf"/g)).toBe(2);
  expect(count(/class="mo-icon"[^>]*aria-label="/g)).toBe(10);
});

test("no element id is used twice", () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

  expect(ids.length).toBe(new Set(ids).size);
});

test("the page loads nothing from other sites", () => {
  const outsideSources = html.match(/\ssrc="(?:https?:)?\/\/[^"]+"/g) ?? [];
  const outsideLinks = (html.match(/<link [^>]+>/g) ?? []).filter(
    (link) =>
      /href="(?:https?:)?\/\//.test(link) && !link.includes("canonical"),
  );

  expect([...outsideSources, ...outsideLinks]).toEqual([]);
});

test("the client script only loads after the first input", () => {
  expect(html).not.toContain('src="/client.js"');
  expect(html).toContain('import("/client.js")');
});
