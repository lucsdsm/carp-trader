import MapViewer from "./components/MapViewer";
import westCoastMap from "./assets/maps/west-coast.png";

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>Carp Trader</h1>
        <p>Planejamento de comércio e exploração dos mapas.</p>
      </header>

      <MapViewer
        name="West Coast"
        imageUrl={westCoastMap}
      />
    </main>
  );
}

export default App;