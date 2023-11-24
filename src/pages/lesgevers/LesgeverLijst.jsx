import useSWR from "swr";
import { getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import LesgeverTable from "../../components/lesgever/LesgeverTable";
import LesgeverTabs from "../../components/lesgever/LesgeverTabs";

export default function LesgeverLijst() {
  const {
    data: lesgevers = [],
    isLoading,
    error,
  } = useSWR("lesgevers", getAll);

  const broodkruimels = [
    { link: "lesgevers", label: "Lesgevers" },
    { link: "lesgevers/lijst", label: "Alle lesgevers" },
  ];

  return (
    <div>
      <AsyncData loading={isLoading} error={error}>
        <Broodkruimels broodkruimels={broodkruimels} />
        <LesgeverTabs index={0} />
        <br />
        <LesgeverTable lesgevers={lesgevers} color="AU" />
      </AsyncData>
    </div>
  );
}
