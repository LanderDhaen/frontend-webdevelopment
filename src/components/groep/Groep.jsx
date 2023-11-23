import LesgeverTable from "../lesgever/LesgeverTable";
import Broodkruimels from "../shared/Broodkruimels";

export default function Groep({ groep, lesgevers, lesvoorbereidingen }) {
  const broodkruimels = [
    { link: "groepen", label: "Groepen" },
    { link: `groepen/${groep.groep_id}`, label: groep.groep_naam },
  ];

  return (
    <div>
      <Broodkruimels broodkruimels={broodkruimels} />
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
    </div>
  );
}
