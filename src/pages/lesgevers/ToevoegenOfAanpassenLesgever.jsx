import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID, getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import LesgeverForm from "../../components/lesgever/LesgeverForm";

export default function ToevoegenOfAanpassenLesgever() {
  const { id } = useParams();

  const {
    data: lesgever,
    error: lesgeverError,
    isLoading: lesgeverLoading,
  } = useSWR(id ? `lesgevers/${id}` : null, getByID);

  const {
    data: groepen = [],
    error: groepenError,
    isLoading: groepenLoading,
  } = useSWR("groepen", getAll);

  return (
    <div>
      <h1>Lesgever toevoegen of aanpassen</h1>
      <AsyncData
        loading={lesgeverLoading || groepenLoading}
        error={lesgeverError || groepenError}
        data={lesgever}
      >
        <LesgeverForm lesgever={lesgever} groepen={groepen} />
      </AsyncData>
    </div>
  );
}
