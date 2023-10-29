import { useState, useCallback } from "react";
import Dropdown from "../extra/Dropdown";
import Lesgever from "./Lesgever";

export default function LesgeverZoek({ groepen, lesgevers }) {
  const [gekozenGroep, setGekozenGroep] = useState(null);
  const [gekozenLesgever, setGekozenLesgever] = useState(null);

  const handleGekozenGroep = useCallback(
    (gekozenGroep) => {
      setGekozenGroep(groepen.find((g) => g.id === parseInt(gekozenGroep)));
    },
    [groepen]
  );

  const handleGekozenLesgever = useCallback(
    (gekozenLesgever) => {
      setGekozenLesgever(
        lesgevers.find((l) => l.id === parseInt(gekozenLesgever))
      );
    },
    [lesgevers]
  );

  const gefilterdeLesgevers = gekozenGroep
    ? lesgevers.filter((lesgever) => lesgever.groep === gekozenGroep.naam)
    : [];

  return (
    <div>
      <Dropdown
        opties={groepen}
        header="Groepen"
        onSelect={handleGekozenGroep}
      />
      <div>
        {gekozenGroep && (
          <Dropdown
            opties={gefilterdeLesgevers}
            header="Lesgevers"
            onSelect={handleGekozenLesgever}
          />
        )}
      </div>
      {gekozenLesgever && <Lesgever lesgever={gekozenLesgever} />}
    </div>
  );
}
