import MapViewer from "./components/MapViewer";

import westCoastMap from "./assets/maps/west-coast.png";
import { tradePoints } from "./data/tradePoints";

function App() {
  const westCoastPoints = tradePoints.filter(
    (point) => point.mapId === "west-coast",
  );

  return (
    <main className="app">
      <header className="app__header">
        <h1>Carp Trader</h1>
        <p>Planejamento de comércio e exploração dos mapas.</p>
      </header>

      <MapViewer
        name="West Coast"
        imageUrl={westCoastMap}
        points={westCoastPoints}
        showCoordinatePicker={import.meta.env.DEV}
      />
    </main>
  );
}

export default App;