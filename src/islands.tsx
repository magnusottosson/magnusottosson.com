import type { ReactNode } from "react";
import { IconRow } from "./icon-row";
import { MapControls } from "./location-map/map-controls";

// The only parts of the page that run in the browser. Everything else is
// static HTML, so only these components end up in the client bundle.
export const ISLANDS = {
  "icon-row": () => <IconRow />,
  "map-controls": () => <MapControls />,
} satisfies Record<string, () => ReactNode>;

export type IslandName = keyof typeof ISLANDS;
