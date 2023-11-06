import { useState, useCallback } from "react";
import useSWR from "swr";
import { getAll } from "../../api";
import LesvoorbereidingTable from "./LesvoorbereidingTable";

export default function LesvoorbereidingPage() {
  const [gekozenGroep, setGekozenGroep] = useState(null);
  const { data: groepen = [], isLoading, error } = useSWR("groepen", getAll);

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
      <br />
      <ul className="list-group list-group-numbered">
        {groepen.map((groep) => (
          <li
            className="list-group-item d-flex justify-content-between align-items-start"
            key={groep.groep_id}
            onClick={() => handleGekozenGroep(groep.groep_id)}
          >
            <div className="ms-2 me-auto">
              <div className="fw-bold">{groep.groep_naam}</div>
              {groep.beschrijving}
            </div>
            <span className="badge bg-primary rounded-pill">15 lessen</span>
          </li>
        ))}
      </ul>
      <br />
      <div>
        {gekozenGroep && <LesvoorbereidingTable groep={gekozenGroep} />}
      </div>
    </div>
  );
}
