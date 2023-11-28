import useSWR from "swr";
import { getByID, getAllBasedOnID } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import GroepTabs from "../../components/groep/GroepTabs";
import { useParams } from "react-router-dom";
import LesvoorbereidingTable from "../../components/groep/LesvoorbereidingTable";

export default function GroepLesvoorbereidingen() {
  const { id } = useParams();

  const {
    data: groep,
    isLoadingGroep,
    errorGroep,
  } = useSWR(id ? ["groepen", id] : null, getByID);

  const {
    data: lesvoorbereidingen = [],
    isLoadingLesvoorbereidingen,
    errorLesvoorbereidingen,
  } = useSWR(
    id ? ["groepen", id, "lesvoorbereidingen"] : null,
    getAllBasedOnID
  );

  const broodkruimels =
    groep && groep.groep_id
      ? [
          { link: "groepen", label: "Groepen" },
          {
            link: `groepen/${groep.groep_id}/lesvoorbereidingen`,
            label: `Lesvoorbereidingen ${groep.groep_naam}`,
          },
        ]
      : [];

  return (
    <div>
      <AsyncData
        loading={isLoadingGroep || isLoadingLesvoorbereidingen}
        error={errorGroep || errorLesvoorbereidingen}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <GroepTabs index={2} id={groep.groep_id} naam={groep.groep_naam} />
        <br />
        <LesvoorbereidingTable lesvoorbereidingen={lesvoorbereidingen} />
      </AsyncData>
    </div>
  );
}
