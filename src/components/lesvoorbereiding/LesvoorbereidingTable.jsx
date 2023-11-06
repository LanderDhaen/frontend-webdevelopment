import useSWR from "swr";
import { getAll } from "../../api";

export default function Lesvoorbereidingen({ groep }) {
  const {
    data: lesvoorbereidingen = [],
    isLoading,
    error,
  } = useSWR("lesvoorbereidingen", getAll);

  const gefilterdeLesvoorbereidingen = groep.groep_id
    ? lesvoorbereidingen.filter(
        (lesvoorbereiding) => lesvoorbereiding.groep_id === groep.groep_id
      )
    : [];

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {gefilterdeLesvoorbereidingen.map((lesvoorbereiding) => (
        <div
          className="card"
          style={{ width: "18rem", margin: "10px" }}
          key={lesvoorbereiding.lesvoorbereiding_id}
        >
          <img src="..." className="card-img-top" alt="..." />{" "}
          {/* TODO: foto toevoegen in src*/}
          <div className="card-body">
            <h5 className="card-title">{groep.groep_naam}</h5>
            <p className="card-text">{groep.beschrijving}</p>
          </div>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">Les: {lesvoorbereiding.les_id}</li>
            <li className="list-group-item">Aantal lesgevers: </li>
          </ul>
          <div className="card-body">
            <a href={lesvoorbereiding.link_to_pdf} className="card-link">
              Link naar lesvoorbereiding
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
