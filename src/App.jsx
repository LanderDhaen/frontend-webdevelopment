import { createContext } from "react";
import LesgeverPage from "./components/lesgever/LesgeverPage";
import GroepPage from "./components/groep/GroepPage";

function App() {
  return (
    <div>
      <GroepPage />
      <LesgeverPage />
    </div>
  );
}

export default App;
