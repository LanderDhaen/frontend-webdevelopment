import useSWR from "swr";
import { getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import LesgeverFilter from "../../components/lesgever/LesgeverFilter";
import LesgeverTabs from "../../components/lesgever/LesgeverTabs";

export default function LesgeverZoek() {
  const {
    data: lesgevers = [],
    isLoading,
    error,
  } = useSWR("lesgevers", getAll);

  const broodkruimels = [
    { link: "lesgevers", label: "Lesgevers" },
    { link: "lesgevers/zoeken", label: "Zoek een lesgever" },
  ];

  return (
    <div>
      <AsyncData loading={isLoading} error={error}>
        <Broodkruimels broodkruimels={broodkruimels} />
        <LesgeverTabs index={2} />
        <br />
        <LesgeverFilter lesgevers={lesgevers} />
      </AsyncData>
    </div>
  );
}
