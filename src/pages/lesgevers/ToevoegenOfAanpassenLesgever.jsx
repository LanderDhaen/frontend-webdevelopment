import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID, getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import LesgeverForm from "../../components/lesgever/LesgeverForm";
import LesgeverTabs from "../../components/lesgever/LesgeverTabs";
import Broodkruimels from "../../components/shared/Broodkruimels";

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

  const broodkruimels = [
    { link: "lesgevers", label: "Lesgevers" },
    { link: "lesgevers/toevoegen", label: "Lesgever toevoegen" },
  ];

  return (
    <div>
      <AsyncData
        loading={lesgeverLoading || groepenLoading}
        error={lesgeverError || groepenError}
        data={lesgever}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <LesgeverTabs index={1} />
        <LesgeverForm lesgever={lesgever} groepen={groepen} />
      </AsyncData>
    </div>
  );
}
