export type MapId = "utah" | "east-coast" | "west-coast";

export type TradePointIcon =
  | "factory"
  | "warehouse"
  | "fuel"
  | "store";

export interface MapPosition {
  x: number;
  y: number;
}

export interface TradePoint {
  id: string;
  mapId: MapId;
  name: string;
  position: MapPosition;
  icon?: TradePointIcon;
}