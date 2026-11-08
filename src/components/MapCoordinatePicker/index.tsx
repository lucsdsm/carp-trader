import { useState } from "react";
import { useMapEvents } from "react-leaflet";

import type { MapPosition } from "../../types/trade";

import "./styles.css";

interface MapCoordinatePickerProps {
  imageWidth: number;
  imageHeight: number;
}

export default function MapCoordinatePicker({
  imageWidth,
  imageHeight,
}: MapCoordinatePickerProps) {
  const [position, setPosition] = useState<MapPosition | null>(
    null,
  );

  useMapEvents({
    click(event) {
      const x = event.latlng.lng;
      const y = imageHeight - event.latlng.lat;

      // Ignora cliques na área externa ao PNG.
      if (
        x < 0 ||
        x > imageWidth ||
        y < 0 ||
        y > imageHeight
      ) {
        return;
      }

      setPosition({
        x: Math.round(x),
        y: Math.round(y),
      });
    },
  });

  return (
    <div
      className="map-coordinate-picker"
      role="status"
      aria-live="polite"
    >
      <span className="map-coordinate-picker__label">
        Coordenada
      </span>

      {position ? (
        <code>
          {`position: { x: ${position.x}, y: ${position.y} }`}
        </code>
      ) : (
        <span>Clique no mapa para obter as coordenadas.</span>
      )}
    </div>
  );
}