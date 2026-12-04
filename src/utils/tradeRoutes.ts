import type { TradePoint } from "../types/trade";

export interface TradeRoute {
  points: TradePoint[];
  products: string[][];
}

// A leg exists when the first location sells something the next one buys.
export function findTradeRoutes(points: TradePoint[], stops: number, includePort = false): TradeRoute[] {
  const connections = new Map(points.map((source) => [source.id, points.flatMap((target) => {
    if (source.id === target.id) return [];
    const products = source.sells.filter((product) => target.buys.includes(product));
    return products.length ? [{ target, products }] : [];
  })]));
  const routes: TradeRoute[] = [];
  function visit(route: TradeRoute) {
    if (route.points.length === stops) {
      routes.push(route);
      return;
    }
    // Without port trades, the port can only be the final delivery.
    if (!includePort && route.points[route.points.length - 1].id.startsWith("port")) return;
    for (const leg of connections.get(route.points[route.points.length - 1].id) ?? []) {
      if (!route.points.some((point) => point.id === leg.target.id)) {
        visit({ points: [...route.points, leg.target], products: [...route.products, leg.products] });
      }
    }
  }
  for (const point of points) visit({ points: [point], products: [] });
  return routes;
}
