import LesgeverList from "./components/lesgever/LesgeverList";
import GroepList from "./components/groep/GroepList";
import { createContext } from "react";

function App() {
  return (
    <div>
      <LesgeverList />
      <GroepList />
    </div>
  );
}

export default App;
