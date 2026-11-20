import utahImage from "../assets/maps/utah.png";
import eastCoastImage from "../assets/maps/east-coast.png";
import westCoastImage from "../assets/maps/west-coast2.png";

import type { MapId } from "../types/trade";

export interface MapDefinition {
  id: MapId;
  name: string;
  imageUrl: string;
}

export const maps: MapDefinition[] = [
  {
    id: "utah",
    name: "Utah",
    imageUrl: utahImage,
  },
  {
    id: "east-coast",
    name: "East Coast",
    imageUrl: eastCoastImage,
  },
  {
    id: "west-coast",
    name: "West Coast",
    imageUrl: westCoastImage,
  },
];