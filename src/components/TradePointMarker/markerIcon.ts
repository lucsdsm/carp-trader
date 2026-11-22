import { divIcon } from "leaflet";
import { createElement, icons } from "lucide";

import type { TradePointIcon } from "../../types/trade";

export function createTradePointIcon(
  iconName?: TradePointIcon,
  popupDirection:
    | "top"
    | "bottom"
    | "left"
    | "right" = "bottom",
) {
  const popupAnchor: [number, number] =
    popupDirection === "top"
      ? [0, -20]
      : popupDirection === "bottom"
        ? [0, 28]
        : popupDirection === "left"
          ? [-28, 0]
          : [28, 0];

  if (!iconName) {
    return divIcon({
      className: "trade-point-marker",
      html: '<span class="trade-point-marker__dot" aria-hidden="true"></span>',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor,
    });
  }

  const iconDefinition = Object.hasOwn(icons, iconName)
    ? icons[iconName]
    : undefined;

  // Também protege contra nomes inválidos recebidos em tempo de execução.
  if (!iconDefinition) {
    return divIcon({
      className: "trade-point-marker",
      html: '<span class="trade-point-marker__dot" aria-hidden="true"></span>',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor,
    });
  }

  const svg = createElement(iconDefinition, {
    width: 20,
    height: 20,
    "stroke-width": 2,
    "aria-hidden": "true",
  });

  const container = document.createElement("span");
  container.className = "trade-point-marker__symbol";
  container.appendChild(svg);

  return divIcon({
    className: "trade-point-marker",
    html: container,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor,
  });
}