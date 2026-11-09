import { useState } from "react";

import MapViewer from "./components/MapViewer";
import Sidebar from "./components/Sidebar";

import { maps } from "./data/maps";
import { tradePoints } from "./data/tradePoints";

import type { MapId } from "./types/trade";

function App() {
  const [selectedMapId, setSelectedMapId] =
    useState<MapId>("west-coast");

  const selectedMap = maps.find(
    (map) => map.id === selectedMapId,
  );

  if (!selectedMap) {
    return <p role="alert">Mapa não encontrado.</p>;
  }

  const selectedPoints = tradePoints.filter(
    (point) => point.mapId === selectedMapId,
  );

  return (
    <div className="app">
      <Sidebar
        maps={maps}
        selectedMapId={selectedMapId}
        onMapChange={setSelectedMapId}
      />

      <main className="app__content">
        <MapViewer
          key={selectedMap.id}
          name={selectedMap.name}
          imageUrl={selectedMap.imageUrl}
          points={selectedPoints}
          showCoordinatePicker={true}
        />
      </main>
    </div>
  );
}

export default App;