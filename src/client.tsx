import { hydrateRoot } from "react-dom/client";
import { type IslandName, ISLANDS } from "./islands";

for (const element of document.querySelectorAll<HTMLElement>("[data-island]")) {
  const name = element.dataset.island ?? "";
  if (!Object.hasOwn(ISLANDS, name)) continue;
  hydrateRoot(element, ISLANDS[name as IslandName](), {
    identifierPrefix: element.dataset.islandId,
  });
}
