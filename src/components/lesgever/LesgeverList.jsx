import { useContext, useState } from "react";
import { LESGEVER_DATA, GROEP_DATA } from "../../api/mock_data";
import { useCallback } from "react";
import Lesgever from "./Lesgever";
import LesgeverForm from "./LesgeverForm";

export default function LesgeverList() {
  const [lesgevers, setLesgevers] = useState(LESGEVER_DATA);
  const [groepen, setGroepen] = useState(GROEP_DATA);
  const [gekozenLesgever, setGekozenLesgever] = useState(null);
  const [gekozenGroep, setGekozenGroep] = useState(null);

  const handleGekozenGroep = useCallback(
    (event) => {
      setGekozenGroep(
        groepen.find((g) => g.id === parseInt(event.target.value))
      );
    },
    [groepen]
  );

  const handleGekozenLesgever = useCallback(
    (event) => {
      setGekozenLesgever(
        lesgevers.find((l) => l.id === parseInt(event.target.value))
      );
    },
    [lesgevers]
  );

  const saveLesgever = useCallback((l) => {
    //  const id = TBD afhankelijk van de database
    const newLesgever = {
      naam: l.naam,
      ...l,
    };
    setLesgevers((lesgevers) => lesgevers.concat(newLesgever));
  }, []);

  const gefilterdeLesgevers = gekozenGroep
    ? lesgevers.filter((lesgever) => lesgever.groep === gekozenGroep.naam)
    : [];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          border: "2px solid white",
          padding: "20px",
        }}
      >
        <h1>Lesgevers Aqua United</h1>
      </div>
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
      </div>
      <div>
        {gekozenGroep && (
          <p>
            Kies een lesgever:{" "}
            <select
              onChange={handleGekozenLesgever}
              value={gekozenLesgever ? gekozenLesgever.id : ""}
            >
              <option value="">Maak een keuze</option>
              {gefilterdeLesgevers.map((lesgever) => (
                <option key={lesgever.id} value={lesgever.id}>
                  {lesgever.naam}
                </option>
              ))}
            </select>
          </p>
        )}
      </div>
      {gekozenLesgever && (
        <Lesgever key={gekozenLesgever.id} {...gekozenLesgever} />
      )}

      <LesgeverForm saveLesgever={saveLesgever} />
    </div>
  );
}
