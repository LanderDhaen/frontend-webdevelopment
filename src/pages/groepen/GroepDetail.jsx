import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID, getByGroepId } from "../../api";
import AsyncData from "../../components/AsyncData";
import Groep from "../../components/groep/Groep";
import Broodkruimels from "../../components/shared/Broodkruimels";

export default function GroepDetail() {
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
  } = useSWR(id ? ["groepen", id, "lesgevers"] : null, getByGroepId);

  console.log(groep);
  console.log(id);
  console.log(lesgevers);

  return (
    <div>
      <Broodkruimels />
      <AsyncData
        loading={isLoadingGroep || isLoadingLesgevers}
        error={errorGroep || errorLesgevers}
      >
        {groep && lesgevers && <Groep groep={groep} lesgevers={lesgevers} />}
      </AsyncData>
    </div>
  );
}
