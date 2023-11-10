import { memo, useCallback } from "react";
import { FaRegTrashCan } from "react-icons/fa6";
import { getByID } from "../../api";
import useSWR from "swr";

export default memo(function Lesgever({ lesgever, onDelete }) {
  const handleDelete = useCallback(() => {
    onDelete(lesgever.lesgever_id);
  }, [lesgever.lesgever_id, onDelete]);

  return (
    <div className="card text-center">
      <img className="card-img-top image-thumbnail" src={lesgever.imageURL} />
      <div className="card-body">
        <h2 className="card-title">{lesgever.lesgever_naam}</h2>
        <p className="card-text">
          <b>Geboortedatum:</b> {lesgever.geboortedatum}
          <br />
          <b>Groep:</b> {lesgever.groep.groep_naam}
          <br />
          <b>Type lesgever:</b> {lesgever.type}
          <br />
          <b>Aanwezigheidspercentage:</b> {lesgever.aanwezigheidspercentage}%
          <br />
          <b>Diploma:</b> {lesgever.diploma}
          <br />
          <b>Email:</b> {lesgever.email}
          <br />
          <b>GSM:</b> {lesgever.GSM}
          <br />
          <button
            className="btn btn-primary"
            onClick={handleDelete}
            data-cy="removeLesgever"
          >
            <FaRegTrashCan /> | Verwijder deze lesgever
          </button>
        </p>
      </div>
    </div>
  );
});
