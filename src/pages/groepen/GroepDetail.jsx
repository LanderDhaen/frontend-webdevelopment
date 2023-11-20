import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID } from "../../api";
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
  } = useSWR(["groepen", id], getByGroepId);

  return (
    <div>
      <Broodkruimels />
      <AsyncData
        loading={isLoadingGroep || isLoadingLesgevers}
        error={errorGroep || errorLesgevers}
      >
        {groep && <Groep groep={groep} lesgevers={lesgevers} />}
      </AsyncData>
    </div>
  );
}
