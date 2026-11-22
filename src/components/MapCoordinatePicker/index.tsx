import { useEffect, useRef, useState } from "react";
import { DomEvent } from "leaflet";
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
  const pickerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<MapPosition | null>(
    null,
  );
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "copied" | "error"
  >("idle");

  useEffect(() => {
    if (pickerRef.current) {
      DomEvent.disableClickPropagation(pickerRef.current);
    }
  }, []);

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
      setCopyStatus("idle");
    },
  });

  const formattedPosition = position
    ? `position: { x: ${position.x}, y: ${position.y} }`
    : null;

  async function handleCopy() {
    if (!formattedPosition) return;

    try {
      await navigator.clipboard.writeText(formattedPosition);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!formattedPosition) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      void handleCopy();
    }
  }

  return (
    <div
      ref={pickerRef}
      className={`map-coordinate-picker${
        formattedPosition ? " map-coordinate-picker--copyable" : ""
      }`}
      role={formattedPosition ? "button" : "status"}
      tabIndex={formattedPosition ? 0 : undefined}
      aria-label={formattedPosition ?? undefined}
      onClick={(event) => {
        event.stopPropagation();
        void handleCopy();
      }}
      onKeyDown={handleKeyDown}
    >
      <span className="map-coordinate-picker__label">
        Coordinates
      </span>

      {formattedPosition ? (
        <>
          <code className="map-coordinate-picker__copy">
            {formattedPosition}
          </code>
          <span className="map-coordinate-picker__feedback" aria-live="polite">
            {copyStatus === "copied" && "Copied"}
            {copyStatus === "error" && "Unable to copy"}
          </span>
        </>
      ) : (
        <span>Click on the map to get the coordinates.</span>
      )}
    </div>
  );
}
