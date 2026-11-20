import { useMemo } from "react";
import {
  CircleMarker,
  Marker,
  Popup,
} from "react-leaflet";
import type { LatLngTuple } from "leaflet";

import TradePointPopup from "../TradePointPopup";

import type {
  TradeHighlight,
  TradePoint,
} from "../../types/trade";

import { createTradePointIcon } from "./markerIcon";

import "./styles.css";

interface TradePointMarkerProps {
  point: TradePoint;
  imageHeight: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  onHighlightChange: (highlight: TradeHighlight) => void;
  onHighlightClear: () => void;
}

export default function TradePointMarker({
  point,
  imageHeight,
  isHighlighted,
  isDimmed,
  onHighlightChange,
  onHighlightClear,
}: TradePointMarkerProps) {
  const markerIcon = useMemo(
    () => createTradePointIcon(point.icon),
    [point.icon],
  );

  const position: LatLngTuple = [
    imageHeight - point.position.y,
    point.position.x,
  ];

  return (
    <>
      <Marker
        position={position}
        icon={markerIcon}
        title={point.name}
        alt={`Ponto de comércio: ${point.name}`}
        opacity={isDimmed ? 0.3 : 1}
        zIndexOffset={isHighlighted ? 1000 : 0}
        eventHandlers={{
          popupclose: onHighlightClear,
        }}
      >
        <Popup
          className="trade-point-popup"
          minWidth={240}
          maxWidth={320}
        >
          <TradePointPopup
            point={point}
            onHighlightChange={onHighlightChange}
            onHighlightClear={onHighlightClear}
          />
        </Popup>
      </Marker>
    </>
  );
}