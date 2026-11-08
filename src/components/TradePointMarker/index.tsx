import { useMemo } from "react";
import { Marker, Popup } from "react-leaflet";
import type { LatLngTuple } from "leaflet";

import type { TradePoint } from "../../types/trade";
import { createTradePointIcon } from "./markerIcon";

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
      alt={`Ponto de comércio: ${point.name}`}
    >
      <Popup className="trade-point-popup">
        <article>
          <span className="trade-point-popup__label">
            Ponto de comércio
          </span>

          <h3 className="trade-point-popup__title">
            {point.name}
          </h3>

          <p className="trade-point-popup__description">
            Produtos e anotações serão adicionados nesta área.
          </p>
        </article>
      </Popup>
    </Marker>
  );
}