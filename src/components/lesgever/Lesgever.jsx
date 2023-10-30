import { memo, useCallback } from "react";
import { FaRegTrashCan } from "react-icons/fa6";

export default memo(function Lesgever({
  id,
  naam,
  groep,
  geboortedatum,
  type,
  aanwezigheidspercentage,
  diploma,
  imageURL,
  email,
  GSM,
  onDelete,
}) {
  const handleDelete = useCallback(() => {
    onDelete(id);
  }, [id, onDelete]);

  return (
    <div className="card text-center">
      <img className="card-img-top image-thumbnail" src={imageURL} />
      <div className="card-body">
        <h2 className="card-title">{naam}</h2>
        <p className="card-text">
          <b>Geboortedatum:</b> {geboortedatum}
          <br />
          <b>Groep:</b> {groep}
          <br />
          <b>Type lesgever:</b> {type}
          <br />
          <b>Aanwezigheidspercentage:</b> {aanwezigheidspercentage}%
          <br />
          <b>Diploma:</b> {diploma}
          <br />
          <b>Email:</b> {email}
          <br />
          <b>GSM:</b> {GSM}
          <br />
          <button className="btn btn-primary" onClick={handleDelete}>
            <FaRegTrashCan /> | Verwijder deze lesgever
          </button>
        </p>
      </div>
    </div>
  );
});
