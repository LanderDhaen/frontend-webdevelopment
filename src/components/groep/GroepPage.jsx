import { useState, useCallback } from "react";
import Groep from "./Groep";
import useSWR from "swr";
import { getAll } from "../../api";
import List from "../shared/List";

export default function GroepList() {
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
      <List
        opties={opties}
        header="Kies een groep"
        onSelect={handleGekozenGroep}
      />
      <br />
      <div>{gekozenGroep && <Groep groep={gekozenGroep} />}</div>
    </div>
  );
}
