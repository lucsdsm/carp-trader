import { divIcon } from "leaflet";
import {
  createElement,
  Factory,
  Fuel,
  Store,
  Warehouse,
} from "lucide";

import type { TradePointIcon } from "../../types/trade";

const iconRegistry = {
  factory: Factory,
  warehouse: Warehouse,
  fuel: Fuel,
  store: Store,
} satisfies Record<TradePointIcon, typeof Factory>;

const defaultMarkerIcon = divIcon({
  className: "trade-point-marker",
  html: '<span class="trade-point-marker__dot" aria-hidden="true"></span>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -14],
});

export function createTradePointIcon(
  iconName?: TradePointIcon,
) {
  if (!iconName) {
    return defaultMarkerIcon;
  }

  const svg = createElement(iconRegistry[iconName], {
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
    popupAnchor: [0, -20],
  });
}