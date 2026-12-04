import { useMemo, useState } from "react";
import { products } from "../../data/products";
import { findTradeRoutes } from "../../utils/tradeRoutes";
import type { TradeRoute } from "../../utils/tradeRoutes";
import type { TradePoint } from "../../types/trade";
import AppIcon from "../AppIcon";
import "./styles.css";

interface Props {
  points: TradePoint[];
  onRouteChange: (route: TradeRoute | null) => void;
}

const routeKey = (route: TradeRoute) => route.points.map((point) => point.id).join(":");

export default function RouteSidebar({ points, onRouteChange }: Props) {
  const [stops, setStops] = useState(3);
  const [menuOpen, setMenuOpen] = useState(false);
  const [includePort, setIncludePort] = useState(false);
  const [pinnedRoute, setPinnedRoute] = useState<TradeRoute | null>(null);
  const [visibleCount, setVisibleCount] = useState(50);
  const routes = useMemo(() => findTradeRoutes(points, stops, includePort), [points, stops, includePort]);

  function toggleRoute(route: TradeRoute) {
    const next = pinnedRoute && routeKey(pinnedRoute) === routeKey(route) ? null : route;
    setPinnedRoute(next);
    onRouteChange(next ?? route);
  }

  return <aside className="route-sidebar" aria-label="Trade routes">
    <div className="route-sidebar__heading">
      <span className="route-sidebar__eyebrow">PLAN YOUR TRIP</span>
      <h2>Trade routes</h2>
      <p>Follow connected trades across this map.</p>
      <label id="route-stops-label">Number of stops</label>
      <div className="sidebar__map-selector">
        <button id="route-stops" type="button" className="sidebar__select" aria-labelledby="route-stops-label route-stops" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span className="route-sidebar__select-dot" aria-hidden="true" />
          <span>{stops} stops</span>
          <span className="sidebar__select-chevron" aria-hidden="true">&#9662;</span>
        </button>
        {menuOpen && <div className="sidebar__map-menu" role="menu" aria-label="Number of stops">
          {[2, 3, 4, 5, 6].map((count) => <button key={count} type="button" role="menuitem" className="sidebar__map-option" data-selected={count === stops} onClick={() => {
            setStops(count);
            setVisibleCount(50);
            setPinnedRoute(null);
            onRouteChange(null);
            setMenuOpen(false);
          }}><span className="route-sidebar__select-dot" aria-hidden="true" />{count} stops</button>)}
        </div>}
      </div>
      <div className="sidebar__setting route-sidebar__port-setting">
        <span id="route-port-label" className="sidebar__setting-label">Include port trades</span>
        <button type="button" className="sidebar__theme-switch" role="switch" aria-checked={includePort} aria-labelledby="route-port-label" onClick={() => {
          setIncludePort((current) => !current);
          setVisibleCount(50);
          setPinnedRoute(null);
          onRouteChange(null);
        }}><span className="sidebar__theme-switch-thumb" /></button>
      </div>
      <p className="route-sidebar__port-hint">{includePort ? "The port can appear at any stop." : "The port can only be the final delivery."}</p>
      <div className="route-sidebar__count">{routes.length} {routes.length === 1 ? "route" : "routes"} found</div>
      <p className="route-sidebar__hint">Hover over a route to preview it. Click the route to keep it highlighted.</p>
    </div>
    <div className="route-sidebar__list">
      {routes.length === 0 && <p className="route-sidebar__empty">No routes found with this number of stops.</p>}
      {routes.slice(0, visibleCount).map((route) => <div
        className="route-sidebar__route" data-pinned={pinnedRoute !== null && routeKey(pinnedRoute) === routeKey(route)}
        key={routeKey(route)}
        role="button" tabIndex={0}
        aria-pressed={pinnedRoute !== null && routeKey(pinnedRoute) === routeKey(route)}
        onClick={() => toggleRoute(route)}
        onKeyDown={(event) => {
          if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            toggleRoute(route);
          }
        }}
        onMouseEnter={() => onRouteChange(route)} onMouseLeave={() => onRouteChange(pinnedRoute)}
        onFocus={() => onRouteChange(route)} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) onRouteChange(pinnedRoute);
        }}
      >
        {route.points.map((point, index) => <div className="route-sidebar__stop" key={point.id}>
          <span className="route-sidebar__number">{index + 1}</span>
          <div className="route-sidebar__details"><strong>{point.name}</strong>
            {route.products[index] && <div className="route-sidebar__products">{route.products[index].map((id) => <span key={id} className="route-sidebar__product"><AppIcon name={products[id]?.icon} size={14} /><span>{products[id]?.name ?? id}</span></span>)}</div>}
          </div>
        </div>)}
      </div>)}
      {visibleCount < routes.length && <button className="route-sidebar__more" type="button" onClick={() => setVisibleCount((count) => count + 50)}>Show more routes</button>}
    </div>
  </aside>;
}
