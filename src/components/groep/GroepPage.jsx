import { useState, useCallback } from "react";
import { LESGEVER_DATA, GROEP_DATA } from "../../api/mock_data";
import Groep from "./Groep";
import useSWR from "swr";
import { getAll } from "../../api";
import Dropdown from "../extra/Dropdown";

export default function GroepList() {
  //  const [groepen, setGroepen] = useState(GROEP_DATA);
  // const [lesgevers, setLesgevers] = useState(LESGEVER_DATA);
  const [gekozenGroep, setGekozenGroep] = useState(null);

  const { data: groepen = [], isLoading, error } = useSWR("groepen", getAll);
  const {
    data: lesgevers = [],
    isLoading2,
    error2,
  } = useSWR("lesgevers", getAll);

  const handleGekozenGroep = useCallback(
    (gekozenGroep) => {
      setGekozenGroep(groepen.find((g) => g.id === parseInt(gekozenGroep)));
    },
    [groepen]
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
          <Groep
            naam={gekozenGroep ? gekozenGroep.naam : ""}
            beschrijving={gekozenGroep ? gekozenGroep.beschrijving : ""}
            aantal={gekozenGroep ? gekozenGroep.aantal : 0}
            lesgevers={gefilterdeLesgevers}
          />
        )}
      </div>
    </div>
  );
}
