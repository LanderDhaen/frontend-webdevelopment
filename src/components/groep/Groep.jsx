import { getByGroepId } from "../../api";
import useSWR from "swr";
import LesgeverTable from "../lesgever/LesgeverTable";

export default function Groep({ groep }) {
  const {
    data: lesgevers = [],
    isLoading,
    error,
  } = useSWR(["groepen", groep.groep_id], getByGroepId);

  return (
    <div className="card-body">
      <br />
      <h1 className="card-title">
        <b> {groep.groep_naam}</b>
      </h1>
      <p className="card-text">
        {groep.beschrijving}
        <br />
        <b>Aantal lesgevers: </b> {groep.aantal_lesgevers}
        <br />
      </p>
      <LesgeverTable lesgevers={lesgevers} />
    </div>
  );
}
