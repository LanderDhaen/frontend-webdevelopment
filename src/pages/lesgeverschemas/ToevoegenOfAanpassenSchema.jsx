import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID, getAll } from "../../api";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import LesgeverSchema from "../../components/lesgeverschema/Lesgeverschema";

export default function ToevoegenOfAanpassenSchema() {
  const { id } = useParams();

  const { data: lesgeverschemas = [] } = useSWR("lesgeverschemas", getAll);

  const {
    data: schema,
    error: schemaError,
    isLoading: schemaLoading,
  } = useSWR(id ? `lesgeverschemas/${id}` : null, getByID);

  const {
    data: lesgevers = [],
    error: lesgeverError,
    isLoading: lesgeverLoading,
  } = useSWR("lesgevers", getAll);

  const {
    data: groepen = [],
    error: groepError,
    isLoading: groepLoading,
  } = useSWR("groepen", getAll);

  const broodkruimels = [
    { link: "lesgeverschemas", label: "Lesgeverschemas" },
    { link: "lesgeverschemas/aanmaken", label: "Lesgeverschema aanmaken" },
  ];

  return (
    <div>
      <AsyncData
        loading={lesgeverLoading || schemaLoading || groepLoading}
        error={lesgeverError || schemaError || groepError}
        data={lesgevers || schema || groepen}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <LesgeverSchema
          lesgevers={lesgevers}
          schema={lesgeverschemas[0]}
          groepen={groepen}
        />
      </AsyncData>
    </div>
  );
}
