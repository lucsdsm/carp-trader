import type { MapDefinition } from "../../data/maps";
import type { MapId } from "../../types/trade";
import { useState } from "react";

import "./styles.css";

interface SidebarProps {
  maps: readonly MapDefinition[];
  selectedMapId: MapId;
  onMapChange: (mapId: MapId) => void;
  logoUrl?: string;
}

export default function Sidebar({
  maps,
  selectedMapId,
  onMapChange,
  logoUrl,
}: SidebarProps) {
  const [mapMenuOpen, setMapMenuOpen] = useState(false);
  const selectedMap = maps.find((map) => map.id === selectedMapId);

  function handleMapChange(value: string) {
    const selectedMap = maps.find((map) => map.id === value);

    if (selectedMap) {
      onMapChange(selectedMap.id);
      setMapMenuOpen(false);
    }
  }

  return (
    <aside className="sidebar" aria-label="Carp Trader sidebar">
      <header className="sidebar__brand">
        {logoUrl ? (
          <img
            className="sidebar__logo"
            src={logoUrl}
            alt=""
          />
        ) : (
          <span
            className="sidebar__logo-placeholder"
            aria-hidden="true"
          >
            CT
          </span>
        )}

        <div>
          <h1 className="sidebar__title">CaRP Trader</h1>

          <p className="sidebar__subtitle">
            Trade planning
          </p>
        </div>
      </header>

      <section
        className="sidebar__section"
        aria-labelledby="sidebar-map-title"
      >
        <h2
          id="sidebar-map-title"
          className="sidebar__section-title"
        >
          Filters
        </h2>

        <label
          className="sidebar__label"
          htmlFor="map-selector"
        >
          Map
        </label>

        <div className="sidebar__map-selector">
          <button
            id="map-selector"
            type="button"
            className="sidebar__select"
            aria-haspopup="menu"
            aria-expanded={mapMenuOpen}
            onClick={() => setMapMenuOpen((open) => !open)}
          >
            <span
              className="sidebar__map-dot"
              data-map-id={selectedMap?.id}
              aria-hidden="true"
            />
            <span>{selectedMap?.name ?? "Select map"}</span>
            <span
              className="sidebar__select-chevron"
              aria-hidden="true"
            >
            </span>
          </button>

          {mapMenuOpen && (
            <div
              className="sidebar__map-menu"
              role="menu"
              aria-label="Select map"
            >
              {maps.map((map) => (
                <button
                  key={map.id}
                  type="button"
                  role="menuitem"
                  className="sidebar__map-option"
                  data-selected={map.id === selectedMapId}
                  onClick={() => handleMapChange(map.id)}
                >
                  <span
                    className="sidebar__map-dot"
                    data-map-id={map.id}
                    aria-hidden="true"
                  />
                  {map.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* <p className="sidebar__description">
          
        </p> */}
      </section>

      <footer className="sidebar__footer">
        developed by @lucsdsm. maps inspired by Stinger, thx DAF Pvnk & Toino.
      </footer>
    </aside>
  );
}
