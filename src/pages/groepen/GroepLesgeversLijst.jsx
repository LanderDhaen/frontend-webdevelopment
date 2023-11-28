import useSWR from "swr";
import { getByID, getAllBasedOnID } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import LesgeverTable from "../../components/lesgever/LesgeverTable";
import GroepTabs from "../../components/groep/GroepTabs";
import { useParams } from "react-router-dom";
import dierenMap from "../../components/shared/DierenMap";

export default function GroepLesgeverLijst() {
  const { id } = useParams();

  const {
    data: groep,
    isLoadingGroep,
    errorGroep,
  } = useSWR(id ? ["groepen", id] : null, getByID);

  const {
    data: lesgevers = [],
    isLoadingLesgevers,
    errorLesgevers,
  } = useSWR(id ? ["groepen", id, "lesgevers"] : null, getAllBasedOnID);

  const broodkruimels = [
    { link: "groepen", label: "Groepen" },
    {
      link: `groepen/${groep.groep_id}/lesgevers`,
      label: `Lesgevers ${groep.groep_naam}`,
    },
  ];

  const dier = dierenMap[id] || dierenMap[8];

  return (
    <div>
      <AsyncData
        loading={isLoadingGroep || isLoadingLesgevers}
        error={errorGroep || errorLesgevers}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <GroepTabs index={1} id={groep.groep_id} naam={groep.groep_naam} />
        <br />
        <LesgeverTable lesgevers={lesgevers} color={dier.badgecolor} />
      </AsyncData>
    </div>
  );
}
