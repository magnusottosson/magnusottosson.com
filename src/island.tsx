import { renderToString } from "react-dom/server";
import { type IslandName, ISLANDS } from "./islands";

interface IslandProps {
  name: IslandName;
  /** Unique on the page, so two islands never generate the same element id. */
  id: string;
}

export function Island({ name, id }: IslandProps) {
  const render = ISLANDS[name];
  if (!render) throw new RangeError(`Unknown island "${name}"`);
  const html = renderToString(render(), { identifierPrefix: id });
  return (
    <div
      data-island={name}
      data-island-id={id}
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
