import { hydrateRoot } from "react-dom/client";
import { ISLANDS } from "./islands";

for (const element of document.querySelectorAll<HTMLElement>("[data-island]")) {
  const render = ISLANDS[element.dataset.island ?? ""];
  if (!render) continue;
  hydrateRoot(element, render(), {
    identifierPrefix: element.dataset.islandId,
  });
}
