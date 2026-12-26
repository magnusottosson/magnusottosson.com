import { expect, test } from "bun:test";
import { tokensToCss } from "./tokens-css";

test("tokens become CSS variables and font faces", () => {
  const tokens = {
    color: {
      tokens: [
        { name: "purple", value: "#bd93f9" },
        { name: "ring", value: "{purple}" },
      ],
    },
    type: {
      fonts: [
        { family: "Barlow", file: "fonts/barlow.woff2", weight: "400" },
        {
          family: "Playfair Display",
          file: "fonts/playfair.woff2",
          weight: "400",
          style: "italic",
        },
      ],
      families: { body: '"Barlow", system-ui, sans-serif' },
    },
    spacing: { tokens: [{ name: "step", value: "24px" }] },
    radius: { tokens: [{ name: "radius", value: "10px" }] },
  };

  const css = tokensToCss(tokens);

  expect(css).toStartWith(
    ':root{--purple:#bd93f9;--ring:var(--purple);--font-body:"Barlow", system-ui, sans-serif;--step:24px;--radius:10px}',
  );
  expect(css).toContain('src:url("/fonts/barlow.woff2") format("woff2")');
  expect(css).toContain("font-style:italic");
});
