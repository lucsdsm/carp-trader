import { useState } from "react";
import { CRS } from "leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import {
  ImageOverlay,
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

import "leaflet/dist/leaflet.css";
import "./styles.css";

interface MapViewerProps {
  name: string;
  imageUrl: string;
  points?: TradePoint[];
  showCoordinatePicker?: boolean;
}

interface FitMapControlProps {
  bounds: LatLngBoundsExpression;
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
      aria-label={`Mapa de ${name}`}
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
            Carregando mapa…
          </p>
        )}

        {image.status === "error" && (
          <p className="map-viewer__message" role="alert">
            Não foi possível carregar o mapa. Verifique o caminho
            da imagem.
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
              alt={`Mapa de ${name}`}
            />

            {highlight && (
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

              const isHighlighted = matchesHighlight(point);

              const isDimmed =
                highlight !== null &&
                point.id !== highlight.sourcePointId &&
                !isHighlighted;

              return (
                <TradePointMarker
                  key={point.id}
                  point={scaledPoint}
                  imageHeight={image.height}
                  isHighlighted={isHighlighted}
                  isDimmed={isDimmed}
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
            aria-label={`Comércio de ${selectedPoint.name}`}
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
