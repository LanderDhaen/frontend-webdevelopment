import useSWR from "swr";
import AsyncData from "../../components/AsyncData";
import { getAll } from "../../api";
import GroepTabel from "../../components/groep/GroepTabel";
import Broodkruimels from "../../components/shared/Broodkruimels";

export default function GroepPage() {
  const {
    data: groepen = [],
    groepenIsLoading,
    groepenError,
  } = useSWR("groepen", getAll);

  return (
    <div>
      <Broodkruimels />
      <AsyncData loading={groepenIsLoading} error={groepenError}>
        <GroepTabel groepen={groepen} />
      </AsyncData>
    </div>
  );
}
