import { useState, useCallback } from "react";
import { LESGEVER_DATA, GROEP_DATA } from "../../api/mock_data";
import Groep from "./Groep";

export default function GroepList() {
  const [groepen, setGroepen] = useState(GROEP_DATA);
  const [lesgevers, setLesgevers] = useState(LESGEVER_DATA);
  const [gekozenGroep, setGekozenGroep] = useState(null);

  const handleGekozenGroep = useCallback(
    (event) => {
      setGekozenGroep(
        groepen.find((g) => g.id === parseInt(event.target.value))
      );
    },
    [groepen]
  );

  const gefilterdeLesgevers = gekozenGroep
    ? lesgevers.filter((lesgever) => lesgever.groep === gekozenGroep.naam)
    : [];

  return (
    <div>
      <p>
        Kies een groep:{" "}
        <select
          onChange={handleGekozenGroep}
          value={gekozenGroep ? gekozenGroep.id : ""}
        >
          <option value="">Maak een keuze</option>
          {groepen.map((groep) => (
            <option key={groep.id} value={groep.id}>
              {groep.naam}
            </option>
          ))}
        </select>
      </p>
      <Groep
        naam={gekozenGroep ? gekozenGroep.naam : ""}
        beschrijving={gekozenGroep ? gekozenGroep.beschrijving : ""}
        aantal={gekozenGroep ? gekozenGroep.aantal : 0}
        lesgevers={gefilterdeLesgevers}
      />
    </div>
  );
}
