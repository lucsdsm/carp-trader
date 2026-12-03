import type { MapDefinition } from "../../data/maps";
import type { MapId } from "../../types/trade";
import { useEffect, useState } from "react";
import AppIcon from "../AppIcon";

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
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("carp-trader-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const selectedMap = maps.find((map) => map.id === selectedMapId);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("carp-trader-theme", theme);
    } catch {
      // The selected theme still applies when storage is unavailable.
    }
  }, [theme]);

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
            <AppIcon name="Fish" size={26} />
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

      <section className="sidebar__section" aria-labelledby="sidebar-settings-title">
        <h2 id="sidebar-settings-title" className="sidebar__section-title">
          Settings
        </h2>
        <div className="sidebar__setting">
          <span id="sidebar-theme-label" className="sidebar__setting-label">Dark theme</span>
          <button
            className="sidebar__theme-switch"
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            aria-labelledby="sidebar-theme-label"
            onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
          >
            <span className="sidebar__theme-switch-thumb" />
          </button>
        </div>
      </section>

      <footer className="sidebar__footer">
        developed by @lucsdsm. maps inspired by Stinger, thx DAF Pvnk & Toino. <br></br>
        join on carp discord: <a href="https://discord.gg/vhYYZr24" target="_blank" rel="noopener noreferrer">https://discord.gg/vhYYZr24</a>
      </footer>
    </aside>
  );
}
