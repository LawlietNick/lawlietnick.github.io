import { defineMdastPlugin } from "satteri";

// Callout: a blockquote that starts with one of these bold labels, written as
// `> **Suositukseni.** Text`, becomes <aside class="callout callout--KIND">.
// The label ends with a full stop in the source; the rendered label drops it. Older notes such as `> **Huomio:**` have a
// colon and stay plain blockquotes.
export const calloutLabels = {
  Vaaditaan: "required",
  Suositukseni: "recommend",
  Huomioitavaa: "note",
  Required: "required",
  "My recommendation": "recommend",
  Note: "note",
  Tarkista: "check",
  Check: "check",
};

export default defineMdastPlugin({
  name: "callouts",
  blockquote(node, ctx) {
    if (node.data?.hProperties) return;
    const [first, ...rest] = node.children;
    const label = first?.type === "paragraph" ? first.children[0] : undefined;
    const text = label?.type === "strong" && label.children.length === 1 ? label.children[0] : undefined;
    if (text?.type !== "text" || !text.value.endsWith(".")) return;
    const kind = calloutLabels[text.value.slice(0, -1)];
    if (!kind) return;

    ctx.replaceNode(node, {
      type: "blockquote",
      data: { hName: "aside", hProperties: { className: ["callout", `callout--${kind}`] } },
      children: [
        {
          type: "paragraph",
          children: [
            {
              ...label,
              data: { hProperties: { className: ["callout__label"] } },
              children: [{ ...text, value: text.value.slice(0, -1) }],
            },
            ...first.children.slice(1),
          ],
        },
        ...rest,
      ],
    });
  },
});
