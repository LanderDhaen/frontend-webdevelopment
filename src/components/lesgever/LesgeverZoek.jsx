import { useState, useCallback } from "react";
import Dropdown from "../shared/Dropdown";
import List from "../shared/List";
import Lesgever from "./Lesgever";
import useSWR from "swr";
import { getAll } from "../../api";

export default function LesgeverZoek({ lesgevers }) {
  const [gekozenGroep, setGekozenGroep] = useState(null);
  const [gekozenLesgever, setGekozenLesgever] = useState(null);

  const { data: groepen = [], isLoading, error } = useSWR("groepen", getAll);

  const optiesGroepen = groepen.map((groep) => ({
    id: groep.groep_id,
    naam: groep.groep_naam,
  }));

  const handleGekozenGroep = useCallback(
    (gekozenGroep) => {
      setGekozenGroep(
        groepen.find((g) => g.groep_id === parseInt(gekozenGroep))
      );
    },
    [groepen]
  );

  const handleGekozenLesgever = useCallback(
    (gekozenLesgever) => {
      setGekozenLesgever(
        lesgevers.find((l) => l.lesgever_id === parseInt(gekozenLesgever))
      );
    },
    [lesgevers]
  );

  const gefilterdeLesgevers = gekozenGroep
    ? lesgevers.filter(
        (lesgever) =>
          lesgever.groep.groep_id === parseInt(gekozenGroep.groep_id)
      )
    : [];

  const optiesLesgevers = gefilterdeLesgevers.map((lesgever) => ({
    id: lesgever.lesgever_id,
    naam: lesgever.lesgever_naam,
  }));

  return (
    <div>
      <List
        opties={optiesGroepen}
        header="Kies een groep"
        onSelect={handleGekozenGroep}
      />
      <div>
        {gekozenGroep && (
          <Dropdown
            opties={optiesLesgevers}
            header={`Kies een lesgever uit de ${gekozenGroep.groep_naam}`}
            onSelect={handleGekozenLesgever}
          />
        )}
      </div>
      <br />
      {gekozenLesgever && <Lesgever lesgever={gekozenLesgever} />}
    </div>
  );
}
