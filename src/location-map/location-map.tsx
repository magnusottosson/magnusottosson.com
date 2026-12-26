import { PinIcon } from "../icons";
import { Island } from "../island";
import { MAP_VIEW_ID } from "./map-controls";
import mapDrawing from "./map.svg" with { type: "text" };

export function LocationMap() {
  return (
    <footer className="mo-map">
      <div className="mo-wrap mo-map__head">
        <h2 className="mo-heading">
          <b>Based in Gothenburg,</b>working worldwide.
        </h2>
        <Island name="icon-row" id="map-icons" />
      </div>
      <div className="mo-map__line" />
      <div
        className="mo-map__view"
        id={MAP_VIEW_ID}
        dangerouslySetInnerHTML={{ __html: mapDrawing }}
      />
      <div className="mo-map__pin" />
      <div className="mo-map__label">
        <b>
          <PinIcon />
          Gothenburg
        </b>
        <span>57.7089° N, 11.9746° E</span>
      </div>
      <div className="mo-map__foot">
        <div className="mo-wrap">
          <span>Magnus Ottosson AB</span>
          <Island name="map-controls" id="map-controls" />
          <span>EOF</span>
        </div>
      </div>
    </footer>
  );
}
