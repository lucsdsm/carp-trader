import { useMemo } from "react";
import { Marker, Popup } from "react-leaflet";
import type { LatLngTuple } from "leaflet";

import type { TradePoint } from "../../types/trade";
import { createTradePointIcon } from "./markerIcon";

import TradePointPopup from "../TradePointPopup"; 

import "./styles.css";

interface TradePointMarkerProps {
  point: TradePoint;
  imageHeight: number;
}

export default function TradePointMarker({
  point,
  imageHeight,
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
    <Marker
      position={position}
      icon={markerIcon}
      title={point.name}
      alt={`Trade Point: ${point.name}`}
    >
      <Popup
        className="trade-point-popup"
        minWidth={240}
        maxWidth={320}
      >
        <TradePointPopup point={point} />
      </Popup>
    </Marker>
  );
}