import LesgeverTable from "../lesgever/LesgeverTable";

export default function Groep({ naam, beschrijving, aantal, lesgevers }) {
  return (
    <div className="card-body">
      <h1 className="card-title">{naam}</h1>
      <p className="card-text">
        {beschrijving}
        <br />
        <b>Aantal lesgevers: </b> {aantal}
        <br />
      </p>
      <LesgeverTable lesgevers={lesgevers} />
    </div>
  );
}
