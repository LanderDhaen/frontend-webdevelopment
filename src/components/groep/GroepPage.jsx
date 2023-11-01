import { useState, useCallback } from "react";
import Groep from "./Groep";
import useSWR from "swr";
import { getAll } from "../../api";
import Dropdown from "../extra/Dropdown";

export default function GroepList() {
  //  const [groepen, setGroepen] = useState(GROEP_DATA);
  // const [lesgevers, setLesgevers] = useState(LESGEVER_DATA);
  const [gekozenGroep, setGekozenGroep] = useState(null);

  const { data: groepen = [], isLoading, error } = useSWR("groepen", getAll);

  const opties = groepen.map((groep) => ({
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

  return (
    <div>
      <Dropdown
        opties={opties}
        header="Groepen"
        onSelect={handleGekozenGroep}
      />
      <div>
        {gekozenGroep && (
          <Groep
            naam={gekozenGroep ? gekozenGroep.naam : ""}
            beschrijving={gekozenGroep ? gekozenGroep.beschrijving : ""}
            aantal={gekozenGroep ? gekozenGroep.aantal_lesgevers : 0}
            lesgevers={gekozenGroep ? gekozenGroep.lesgevers : []}
          />
        )}
      </div>
    </div>
  );
}
