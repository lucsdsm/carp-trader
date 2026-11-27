import type { icons } from "lucide";

export type IconName = keyof typeof icons;

export type TradePointIcon = IconName;

export type MapId = "utah" | "east-coast" | "west-coast";

export type TradeDirection = "buys" | "sells";

export type TradeRating = "good" | "neutral" | "bad";

export interface MapPosition {
  x: number;
  y: number;
}

export interface Product {
  id: string;
  mapId?: MapId;
  name: string;
  icon?: IconName;
}

export interface TradePoint {
  id: string;
  mapId: MapId;
  name: string;
  position: MapPosition;
  icon?: TradePointIcon;

  buys: string[];
  sells: string[];
}

export interface TradeHighlight {
  productId: string;
  sourcePointId: string;
  targetDirection: "buys" | "sells";
}
