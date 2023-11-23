import useSWR from "swr";
import { getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import LesvoorbereidingFilter from "../../components/lesvoorbereiding/LesvoorbereidingFilter";

export default function LesvoorbereidingPage() {
  const {
    data: lesvoorbereidingen = [],
    isLoading,
    error,
  } = useSWR("lesvoorbereidingen", getAll);

  const broodkruimels = [
    { link: "lesvoorbereidingen", label: "Lesvoorbereidingen" },
  ];

  return (
    <div>
      <Broodkruimels broodkruimels={broodkruimels} />
      <br />
      <AsyncData isLoading={isLoading} isError={error}>
        <LesvoorbereidingFilter lesvoorbereidingen={lesvoorbereidingen} />
      </AsyncData>
    </div>
  );
}
