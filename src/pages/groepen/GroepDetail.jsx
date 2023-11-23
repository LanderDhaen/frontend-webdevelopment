import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID } from "../../api";
import AsyncData from "../../components/AsyncData";
import GroepTabs from "../../components/groep/GroepTabs";
import Broodkruimels from "../../components/shared/Broodkruimels";

export default function GroepDetail() {
  const { id } = useParams();

  const {
    data: groep,
    isLoadingGroep,
    errorGroep,
  } = useSWR(id ? ["groepen", id] : null, getByID);

  const broodkruimels = groep
    ? [
        { link: "groepen", label: "Groepen" },
        {
          link: `groepen/${groep.groep_id}`,
          label: `${groep.groep_naam}`,
        },
      ]
    : [];

  return (
    <div>
      <AsyncData loading={isLoadingGroep} error={errorGroep}>
        {groep && <Broodkruimels broodkruimels={broodkruimels} />}
        {groep && (
          <GroepTabs index={0} id={groep.groep_id} naam={groep.groep_naam} />
        )}
      </AsyncData>
    </div>
  );
}
