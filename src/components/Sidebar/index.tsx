import type { MapDefinition } from "../../data/maps";
import type { MapId } from "../../types/trade";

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
  function handleMapChange(value: string) {
    const selectedMap = maps.find((map) => map.id === value);

    if (selectedMap) {
      onMapChange(selectedMap.id);
    }
  }

  return (
    <aside className="sidebar" aria-label="Painel do Carp Trader">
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

        <select
          id="map-selector"
          className="sidebar__select"
          value={selectedMapId}
          onChange={(event) => {
            handleMapChange(event.target.value);
          }}
        >
          {maps.map((map) => (
            <option key={map.id} value={map.id}>
              {map.name}
            </option>
          ))}
        </select>

        {/* <p className="sidebar__description">
          
        </p> */}
      </section>

      <footer className="sidebar__footer">
        developed by @lucsdsm.
      </footer>
    </aside>
  );
}