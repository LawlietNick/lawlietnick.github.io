import { test } from "vitest";
import assert from "node:assert/strict";
import { markdownToHtml } from "satteri";
import steps from "../src/utils/markdown-steps.js";

const render = (md) => markdownToHtml(md, { mdastPlugins: [steps] }).html;

test("a step heading gets its number in a span and keeps the full text", () => {
  const html = render("## Vaihe 2 / 6. Valitse sijainti");
  assert.match(html, /<h2[^>]*class="step-heading"/);
  assert.match(html, /<span class="step-heading__num">Vaihe 2 \/ 6<\/span> Valitse sijainti/);
});

test("other headings are left alone", () => {
  for (const md of ["## Ennen aloitusta", "### Vaihe 2 / 6. Alaotsikko"]) {
    assert.doesNotMatch(render(md), /step-heading/, md);
  }
});
