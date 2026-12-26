import { Button } from "@ui-sdk/react/button";
import { useEffect, useRef, useState } from "react";
import { MinusIcon, PlusIcon } from "../icons";
import { MapZoom, type MapZoomState, ZOOM_LEVELS } from "./map-zoom";

export const MAP_VIEW_ID = "map";

const INITIAL_STATE: MapZoomState = {
  level: 0,
  canZoomIn: false,
  canZoomOut: true,
};

export function MapControls() {
  const [state, setState] = useState(INITIAL_STATE);
  const zoom = useRef<MapZoom | null>(null);

  useEffect(() => {
    const view = document.getElementById(MAP_VIEW_ID);
    if (!view) return;
    const mapZoom = new MapZoom(view, (next) =>
      setState((previous) =>
        previous.level === next.level &&
        previous.canZoomIn === next.canZoomIn &&
        previous.canZoomOut === next.canZoomOut
          ? previous
          : next,
      ),
    );
    zoom.current = mapZoom;
    return () => mapZoom.destroy();
  }, []);

  return (
    <div className="mo-map__zoom">
      <Button
        aria-label="Zoom out"
        disabled={!state.canZoomOut}
        onClick={() => zoom.current?.step(1)}
      >
        <MinusIcon />
      </Button>
      <output aria-live="polite">{ZOOM_LEVELS[state.level]}</output>
      <Button
        aria-label="Zoom in"
        disabled={!state.canZoomIn}
        onClick={() => zoom.current?.step(-1)}
      >
        <PlusIcon />
      </Button>
    </div>
  );
}
