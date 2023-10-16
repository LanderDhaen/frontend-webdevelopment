export default function Lesgever({
  naam,
  groep,
  geboortedatum,
  type,
  aanwezigheidspercentage,
  diploma,
  imageURL,
}) {
  return (
    <div className="card text-center">
      <img className="card-img-top image-thumbnail" src={imageURL} />
      <div className="card-body">
        <h2 className="card-title">{naam}</h2>
        <p className="card-text">
          <b>Geboortedatum:</b>
          {geboortedatum}
          <br />
          <b>Groep:</b> {groep}
          <br />
          <b>Type lesgever:</b> {type}
          <br />
          <b>Aanwezigheidspercentage:</b> {aanwezigheidspercentage} %
          <br />
          <b>Diploma:</b> {diploma}
        </p>
      </div>
    </div>
  );
}
