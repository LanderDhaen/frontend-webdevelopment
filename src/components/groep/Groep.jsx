import LesgeverTable from "../lesgever/LesgeverTable";

export default function Groep({ groep }) {
  return (
    <div className="card-body">
      <h1 className="card-title">{groep.naam}</h1>
      <p className="card-text">
        {groep.beschrijving}
        <br />
        <b>Aantal lesgevers: </b> {groep.aantal_lesgevers}
        <br />
      </p>
      <LesgeverTable lesgevers={groep.lesgevers} />
    </div>
  );
}
