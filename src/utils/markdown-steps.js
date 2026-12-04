import { defineMdastPlugin } from "satteri";

// Step heading: `## Vaihe 2 / 6. Valitse sijainti` keeps its text (the table of
// contents and the anchor use it) but renders the "Vaihe 2 / 6" part as its own span,
// so the stylesheet can set the step number apart from the title.
const stepHeading = /^((?:Vaihe|Step) \d+ \/ \d+)\.\s+([\s\S]+)$/;

export default defineMdastPlugin({
  name: "step-headings",
  heading(node, ctx) {
    if (node.depth !== 2 || node.data?.hProperties) return;
    const [first, ...rest] = node.children;
    if (first?.type !== "text") return;
    const match = stepHeading.exec(first.value);
    if (!match) return;

    ctx.replaceNode(node, {
      type: "heading",
      depth: 2,
      data: { hProperties: { className: ["step-heading"] } },
      children: [
        { type: "emphasis", data: { hName: "span", hProperties: { className: ["step-heading__num"] } }, children: [{ type: "text", value: match[1] }] },
        { type: "text", value: ` ${match[2]}` },
        ...rest,
      ],
    });
  },
});
