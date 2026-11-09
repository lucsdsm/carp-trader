import type { Product } from "../types/trade";

export const products: Record<string, Product> = {
  coal: {
    id: "coal",
    name: "Carvão",
    icon: "Pickaxe",
  },

  timber: {
    id: "timber",
    name: "Madeira",
    icon: "Trees",
  },

  fuel: {
    id: "fuel",
    name: "Combustível",
    icon: "Fuel",
  },

  tools: {
    id: "tools",
    name: "Ferramentas",
    icon: "Wrench",
  },

  supplies: {
    id: "supplies",
    name: "Suprimentos",
    // Sem ícone: será usado Package.
  },
};