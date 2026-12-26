import { cp, rm } from "node:fs/promises";
import { basename } from "node:path";
import tokens from "../design-system/tokens.json";
import { renderDocument } from "../src/document";
import { tokensToCss } from "./tokens-css";

const OUTPUT_DIRECTORY = "dist";

async function bundle(entrypoint: string, naming: string) {
  const result = await Bun.build({
    entrypoints: [entrypoint],
    outdir: OUTPUT_DIRECTORY,
    naming,
    minify: true,
    target: "browser",
    define: { "process.env.NODE_ENV": '"production"' },
  });
  const [output] = result.outputs;
  if (!output) throw new Error(`Bundling ${entrypoint} produced no output`);
  return output;
}

await rm(OUTPUT_DIRECTORY, { recursive: true, force: true });
await cp("public", OUTPUT_DIRECTORY, { recursive: true });

const stylesheet = await bundle("src/styles.css", "styles.[ext]");
const css = tokensToCss(tokens) + (await stylesheet.text());
await rm(stylesheet.path);

const clientScript = await bundle("src/client.tsx", "[name]-[hash].[ext]");
const html = renderDocument({
  css,
  clientScriptPath: `/${basename(clientScript.path)}`,
});
await Bun.write(`${OUTPUT_DIRECTORY}/index.html`, html);

const kilobytes = (bytes: number) => `${(bytes / 1024).toFixed(1)} kB`;
console.log(
  `index.html ${kilobytes(Buffer.byteLength(html))}, ${basename(clientScript.path)} ${kilobytes(clientScript.size)}`,
);
