export default Groep({
  id,
  naam,
  beschrijving,
  aantal,
});

{
  return (
    <div className="card-body">
      <h1 className="card-title">{naam}</h1>
      <p className="card-text">
        {beschrijving}
        <br />
        <b>Aantal lesgevers: </b>
        {aantal}
      </p>
    </div>
  );
}
