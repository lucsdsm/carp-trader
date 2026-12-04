import { useMemo, useState } from "react";

import MapViewer from "./components/MapViewer";
import Sidebar from "./components/Sidebar";
import RouteSidebar from "./components/RouteSidebar";
import type { TradeRoute } from "./utils/tradeRoutes";

import { maps } from "./data/maps";
import { tradePoints } from "./data/tradePoints";

import type { MapId, TradePoint } from "./types/trade";

function App() {
  const [selectedMapId, setSelectedMapId] =
    useState<MapId>("west-coast");
  const [activeRoute, setActiveRoute] = useState<TradeRoute | null>(null);
  const selectedPoints = useMemo(() => tradePoints.filter(
    (point): point is TradePoint =>
      point.mapId === selectedMapId && point.position !== undefined,
  ), [selectedMapId]);

  const selectedMap = maps.find(
    (map) => map.id === selectedMapId,
  );

  if (!selectedMap) {
    return <p role="alert">Map not found.</p>;
  }

  return (
    <div className="app">
      <Sidebar
        maps={maps}
        selectedMapId={selectedMapId}
        onMapChange={(id) => { setActiveRoute(null); setSelectedMapId(id); }}
      />

      <RouteSidebar key={selectedMapId} points={selectedPoints} onRouteChange={setActiveRoute} />

      <main className="app__content">
        <MapViewer
          key={selectedMap.id}
          name={selectedMap.name}
          imageUrl={selectedMap.imageUrl}
          points={selectedPoints}
          activeRoute={activeRoute}
          showCoordinatePicker={true}
        />
      </main>
    </div>
  );
}

export default App;
