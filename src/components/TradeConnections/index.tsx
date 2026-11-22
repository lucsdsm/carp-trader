import { SVGOverlay } from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";

import type { TradeHighlight, TradePoint } from "../../types/trade";

import "./styles.css";

interface TradeConnectionsProps {
  points: TradePoint[];
  highlight: TradeHighlight;
  imageWidth: number;
  imageHeight: number;
  bounds: LatLngBoundsExpression;
}

function routePath(
  source: TradePoint,
  target: TradePoint,
  imageWidth: number,
  imageHeight: number,
) {
  const scaleX = imageWidth / 2048;
  const scaleY = imageHeight / 2048;
  const sourceX = source.position.x * scaleX;
  const sourceY = source.position.y * scaleY;
  const targetX = target.position.x * scaleX;
  const targetY = target.position.y * scaleY;
  const deltaX = targetX - sourceX;
  const deltaY = targetY - sourceY;
  const distance = Math.hypot(deltaX, deltaY);

  if (distance < 48) return null;

  const unitX = deltaX / distance;
  const unitY = deltaY / distance;
  const bend = Math.min(distance * 0.18, 150);
  const centerX = (sourceX + targetX) / 2;
  const centerY = (sourceY + targetY) / 2;
  const controlX = Math.max(12, Math.min(imageWidth - 12, centerX + unitY * bend));
  const controlY = Math.max(12, Math.min(imageHeight - 12, centerY - unitX * bend));

  return `M ${sourceX + unitX * 20} ${sourceY + unitY * 20} Q ${controlX} ${controlY} ${targetX - unitX * 24} ${targetY - unitY * 24}`;
}

export default function TradeConnections({
  points,
  highlight,
  imageWidth,
  imageHeight,
  bounds,
}: TradeConnectionsProps) {
  const source = points.find((point) => point.id === highlight.sourcePointId);

  if (!source) return null;

  const routes = points.flatMap((point) => {
    if (
      point.id === source.id ||
      !point[highlight.targetDirection].includes(highlight.productId)
    ) {
      return [];
    }

    const seller = highlight.targetDirection === "sells" ? point : source;
    const buyer = highlight.targetDirection === "sells" ? source : point;
    const path = routePath(seller, buyer, imageWidth, imageHeight);
    return path ? [{ id: point.id, path }] : [];
  });

  if (routes.length === 0) return null;

  return (
    <SVGOverlay
      bounds={bounds}
      className="trade-connections"
      interactive={false}
      attributes={{
        viewBox: `0 0 ${imageWidth} ${imageHeight}`,
        preserveAspectRatio: "none",
        "aria-hidden": "true",
      }}
    >
      <defs>
        <marker
          id="trade-connection-arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="4"
          orient="auto"
        >
          <path d="M 1 1 L 7 4 L 1 7 Z" className="trade-connections__arrow" />
        </marker>
      </defs>
      {routes.map(({ id, path }) => (
        <g key={id} className="trade-connections__route">
          <path d={path} className="trade-connections__shadow" />
          <path d={path} className="trade-connections__line" markerEnd="url(#trade-connection-arrow)" />
          <path d={path} className="trade-connections__flow" />
        </g>
      ))}
    </SVGOverlay>
  );
}
