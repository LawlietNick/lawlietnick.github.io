import { test } from "vitest";
import assert from "node:assert/strict";
import { markdownToHtml } from "satteri";
import callouts from "../src/utils/markdown-callouts.js";

const render = (md) => markdownToHtml(md, { mdastPlugins: [callouts] }).html;

test("a labelled blockquote becomes a callout of the matching kind", () => {
  const html = render("> **Suositukseni.** Valitse `EU`.");
  assert.match(html, /<aside class="callout callout--recommend">/);
  assert.match(html, /<strong class="callout__label">Suositukseni<\/strong>/);
  assert.match(html, /Valitse <code>EU<\/code>\./);
});

test("each Finnish and English label maps to its kind", () => {
  const kinds = {
    Vaaditaan: "required",
    Huomioitavaa: "note",
    Required: "required",
    "My recommendation": "recommend",
    Note: "note",
  };
  for (const [label, kind] of Object.entries(kinds)) {
    assert.match(render(`> **${label}.** Text.`), new RegExp(`callout--${kind}`), label);
  }
});

test("later paragraphs and lists stay inside the callout", () => {
  const html = render("> **Huomioitavaa.** Yksi.\n>\n> Kaksi.\n>\n> - kohta");
  assert.equal(html.match(/<aside/g).length, 1);
  assert.match(html, /<p>Kaksi\.<\/p>/);
  assert.match(html, /<li>kohta<\/li>/);
});

test("other blockquotes are left alone", () => {
  for (const md of ["> **Huomio:** Vanha muoto.", "> Tavallinen lainaus.", "> **Tuntematon.** Teksti."]) {
    const html = render(md);
    assert.match(html, /<blockquote>/, md);
    assert.doesNotMatch(html, /callout/, md);
  }
});
