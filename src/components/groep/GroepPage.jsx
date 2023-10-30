import { useState, useCallback } from "react";
<<<<<<< HEAD
import { LESGEVER_DATA, GROEP_DATA } from "../../api/mock_data";
=======
>>>>>>> cfcaf0d (- Weergeven data in /groepen)
import Groep from "./Groep";
import useSWR from "swr";
import { getAll } from "../../api";
import Dropdown from "../extra/Dropdown";

export default function GroepList() {
  //  const [groepen, setGroepen] = useState(GROEP_DATA);
  // const [lesgevers, setLesgevers] = useState(LESGEVER_DATA);
  const [gekozenGroep, setGekozenGroep] = useState(null);

  const { data: groepen = [], isLoading, error } = useSWR("groepen", getAll);
<<<<<<< HEAD
  const {
    data: lesgevers = [],
    isLoading2,
    error2,
  } = useSWR("lesgevers", getAll);

  const handleGekozenGroep = useCallback(
    (gekozenGroep) => {
      setGekozenGroep(groepen.find((g) => g.id === parseInt(gekozenGroep)));
=======

  const opties = groepen.map((groep) => ({
    id: groep.groep_id,
    naam: groep.groep_naam,
  }));

  const handleGekozenGroep = useCallback(
    (gekozenGroep) => {
      setGekozenGroep(
        groepen.find((g) => g.groep_id === parseInt(gekozenGroep))
      );
>>>>>>> cfcaf0d (- Weergeven data in /groepen)
    },
    [groepen]
  );

<<<<<<< HEAD
  const gefilterdeLesgevers = gekozenGroep
    ? lesgevers.filter((lesgever) => lesgever.groep === gekozenGroep.naam)
    : [];

  return (
    <div>
      <Dropdown
        opties={groepen}
=======
  return (
    <div>
      <Dropdown
        opties={opties}
>>>>>>> cfcaf0d (- Weergeven data in /groepen)
        header="Groepen"
        onSelect={handleGekozenGroep}
      />
      <div>
        {gekozenGroep && (
          <Groep
            naam={gekozenGroep ? gekozenGroep.naam : ""}
            beschrijving={gekozenGroep ? gekozenGroep.beschrijving : ""}
<<<<<<< HEAD
            aantal={gekozenGroep ? gekozenGroep.aantal : 0}
            lesgevers={gefilterdeLesgevers}
=======
            aantal={gekozenGroep ? gekozenGroep.aantal_lesgevers : 0}
            lesgevers={gekozenGroep ? gekozenGroep.lesgevers : []}
>>>>>>> cfcaf0d (- Weergeven data in /groepen)
          />
        )}
      </div>
    </div>
  );
}
