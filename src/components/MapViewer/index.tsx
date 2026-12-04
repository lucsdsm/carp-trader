import { useState } from "react";
import { CRS } from "leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import {
  ImageOverlay,
  SVGOverlay,
  MapContainer,
  useMap,
  ZoomControl,
} from "react-leaflet";

import { useMapImage } from "./useMapImage";
import { useTradeHighlight } from "./useTradeHighlight";

import TradePointMarker from "../TradePointMarker";
import MapCoordinatePicker from "../MapCoordinatePicker";
import TradePointPopup from "../TradePointPopup";
import TradeConnections from "../TradeConnections";

import type { TradePoint } from "../../types/trade";
import type { TradeRoute } from "../../utils/tradeRoutes";

import "leaflet/dist/leaflet.css";
import "./styles.css";

interface MapViewerProps {
  name: string;
  imageUrl: string;
  points?: TradePoint[];
  showCoordinatePicker?: boolean;
  activeRoute: TradeRoute | null;
}

interface FitMapControlProps {
  bounds: LatLngBoundsExpression;
}

function curvedRoute(points: TradePoint[], width: number, height: number) {
  return points.slice(1).map((target, index) => {
    const source = points[index];
    const x1 = source.position.x * width / 2048;
    const y1 = source.position.y * height / 2048;
    const x2 = target.position.x * width / 2048;
    const y2 = target.position.y * height / 2048;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const distance = Math.hypot(dx, dy);
    if (!distance) return `M ${x1} ${y1}`;
    const bend = Math.min(distance * 0.15, 120);
    const cx = Math.max(0, Math.min(width, (x1 + x2) / 2 + dy / distance * bend));
    const cy = Math.max(0, Math.min(height, (y1 + y2) / 2 - dx / distance * bend));
    return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  }).join(" ");
}

function FitMapControl({ bounds }: FitMapControlProps) {
  const map = useMap();

  function handleFitMap() {
    map.fitBounds(bounds, {
      padding: [24, 24],
      animate: true,
    });
  }

  return (
    <div className="map-viewer__actions">
      <button
        className="map-viewer__fit-button"
        type="button"
        onClick={handleFitMap}
      >
        RESET
      </button>
    </div>
  );
}

export default function MapViewer({
  name,
  imageUrl,
  points = [],
  showCoordinatePicker = false,
  activeRoute,
}: MapViewerProps) {
  const image = useMapImage(imageUrl);
  const [selectedPoint, setSelectedPoint] =
    useState<TradePoint | null>(null);

  const {
    highlight,
    setHighlight,
    clearHighlight,
    matchesHighlight,
  } = useTradeHighlight();

  return (
    <section
      className="map-viewer"
      aria-label={`Map of ${name}`}
    >
      <header className="map-viewer__header">
        <div>
          <span className="map-viewer__eyebrow">
            MAP EXPLORER
          </span>

          <h2 className="map-viewer__title">{name}</h2>
        </div>

        <span className="map-viewer__hint">
          Drag to move, scroll to zoom
        </span>
      </header>

      <div className="map-viewer__viewport">
        {image.status === "loading" && (
          <p className="map-viewer__message" role="status">
            Loading map…
          </p>
        )}

        {image.status === "error" && (
          <p className="map-viewer__message" role="alert">
            Unable to load the map. Check the image path.
          </p>
        )}

        {image.status === "success" && (
          <MapContainer
            key={image.imageUrl}
            className="map-viewer__map"
            crs={CRS.Simple}
            bounds={image.bounds}
            boundsOptions={{ padding: [24, 24] }}
            maxBounds={image.bounds}
            maxBoundsViscosity={1}
            minZoom={-8}
            maxZoom={3}
            zoomSnap={0.25}
            zoomDelta={0.5}
            zoomControl={false}
            scrollWheelZoom
          >
            <ImageOverlay
              url={image.imageUrl}
              bounds={image.bounds}
              alt={`Map of ${name}`}
            />

            {activeRoute && (
              <SVGOverlay bounds={image.bounds} className="trade-connections" interactive={false}
                attributes={{ viewBox: `0 0 ${image.width} ${image.height}`, preserveAspectRatio: "none", "aria-hidden": "true" }}>
                <g className="trade-connections__route">
                  {["shadow", "line", "flow"].map((style) => <path key={style}
                    d={curvedRoute(activeRoute.points, image.width, image.height)}
                    className={`trade-connections__${style}`} />)}
                </g>
              </SVGOverlay>
            )}

            {!activeRoute && highlight && (
              <TradeConnections
                points={points}
                highlight={highlight}
                imageWidth={image.width}
                imageHeight={image.height}
                bounds={image.bounds}
              />
            )}

            {points.map((point) => {
              const scaledPoint: TradePoint = {
                ...point,
                position: {
                  x: Math.round(
                    point.position.x *
                      (image.width / 2048),
                  ),
                  y: Math.round(
                    point.position.y *
                      (image.height / 2048),
                  ),
                },
              };

              const isHighlighted = activeRoute
                ? activeRoute.points.some((routePoint) => routePoint.id === point.id)
                : matchesHighlight(point);

              const isDimmed =
                activeRoute ? !isHighlighted : highlight !== null &&
                point.id !== highlight.sourcePointId &&
                !isHighlighted;

              return (
                <TradePointMarker
                  key={point.id}
                  point={scaledPoint}
                  imageHeight={image.height}
                  isHighlighted={isHighlighted}
                  isDimmed={isDimmed}
                  stopNumber={activeRoute ? (() => {
                    const index = activeRoute.points.findIndex((routePoint) => routePoint.id === point.id);
                    return index < 0 ? undefined : index + 1;
                  })() : undefined}
                  onPointSelect={(selected) => {
                    setSelectedPoint(selected);
                    clearHighlight();
                  }}
                />
              );
            })}

            {showCoordinatePicker && (
              <MapCoordinatePicker
                imageWidth={image.width}
                imageHeight={image.height}
              />
            )}

            <ZoomControl position="bottomright" />

            <FitMapControl bounds={image.bounds} />
          </MapContainer>
        )}

        {selectedPoint && (
          <aside
            className="map-viewer__trade-panel"
            aria-label={`Trade details for ${selectedPoint.name}`}
          >
            <TradePointPopup
              point={selectedPoint}
              onHighlightChange={setHighlight}
              onHighlightClear={clearHighlight}
              onClose={() => {
                setSelectedPoint(null);
                clearHighlight();
              }}
            />
          </aside>
        )}
      </div>
    </section>
  );
}
