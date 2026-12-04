import { useMemo } from "react";
import { Marker, Tooltip } from "react-leaflet";
import type { LatLngTuple, LeafletMouseEvent } from "leaflet";

import type {
  TradePoint,
} from "../../types/trade";

import { createTradePointIcon } from "./markerIcon";

import "./styles.css";

interface TradePointMarkerProps {
  point: TradePoint;
  imageHeight: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  stopNumber?: number;
  onPointSelect: (point: TradePoint) => void;
}

export default function TradePointMarker({
  point,
  imageHeight,
  isHighlighted,
  isDimmed,
  stopNumber,
  onPointSelect,
}: TradePointMarkerProps) {
  const markerIcon = useMemo(
    () => createTradePointIcon(point.icon),
    [point.icon],
  );

  const position: LatLngTuple = [
    imageHeight - point.position.y,
    point.position.x,
  ];

  function handleClick(event: LeafletMouseEvent) {
    event.originalEvent.stopPropagation();
    onPointSelect(point);
  }

  return (
    <Marker
      position={position}
      icon={markerIcon}
      title={point.name}
      alt={`Trade location: ${point.name}`}
      opacity={isDimmed ? 0.3 : 1}
      zIndexOffset={isHighlighted ? 1000 : 0}
      eventHandlers={{
        click: handleClick,
      }}
    >
      {stopNumber !== undefined && <Tooltip permanent direction="top" offset={[14, -9]} className="trade-point-marker__number">{stopNumber}</Tooltip>}
    </Marker>
  );
}
