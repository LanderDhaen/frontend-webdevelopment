import useSWR from "swr";
import { getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import LesgeverschemaForm from "../../components/lesgeverschema/LesgeverschemaForm";

export default function ToevoegenOfAanpassenSchema() {
  const {
    data: schemas = [],
    error: schemaError,
    isLoading: schemaLoading,
  } = useSWR("lesgeverschemas", getAll);

  const {
    data: lesgevers = [],
    error: lesgeverError,
    isLoading: lesgeverLoading,
  } = useSWR("lesgevers", getAll);

  const {
    data: lessen = [],
    error: lesError,
    isLoading: lesLoading,
  } = useSWR("lessen", getAll);

  const broodkruimels = [
    { link: "lesgeverschemas", label: "Lesgeverschemas" },
    { link: "lesgeverschemas/aanmaken", label: "Lesgeverschema aanmaken" },
  ];

  return (
    <div>
      <AsyncData
        loading={lesgeverLoading || schemaLoading || lesLoading}
        error={lesgeverError || schemaError || lesError}
        data={lesgevers || schemas || lessen}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <LesgeverschemaForm
          lesgevers={lesgevers}
          lessen={lessen}
          schemas={schemas}
        />
      </AsyncData>
    </div>
  );
}
