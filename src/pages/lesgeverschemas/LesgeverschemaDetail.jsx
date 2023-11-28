import useSWR from "swr";
import { mutate } from "swr";
import { getAllBasedOnID, getAll } from "../../api";
import { useParams } from "react-router-dom";
import AsyncData from "../../components/AsyncData";
import Broodkruimels from "../../components/shared/Broodkruimels";
import Lesgeverschema from "../../components/lesgeverschema/Lesgeverschema";
import { Flex, Center } from "@chakra-ui/react";

export default function LesgeverschemaDetail() {
  const { id } = useParams();

  const {
    data: schema,
    error: schemaError,
    isLoading: schemaLoading,
  } = useSWR(id ? ["lessen", id, "lesgeverschemas"] : null, getAllBasedOnID);

  const triggerReload = () => {
    mutate(["lesgeverschemas", id]);
  };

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

  const broodkruimels = schema
    ? [
        { link: "lesgeverschemas", label: "Lesgeverschemas" },
        {
          link: `lesgeverschema/${schema.les_id}`,
          label: `Lesgeverschema van les ${schema[0].les_id}`,
        },
      ]
    : [];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData
        loading={lesgeverLoading || schemaLoading || groepLoading}
        error={lesgeverError || schemaError || groepError}
        data={lesgevers || schema || groepen}
      >
        <Broodkruimels broodkruimels={broodkruimels} />
        <Center flex="1">
          {schema && (
            <Lesgeverschema
              lesgevers={lesgevers}
              groepen={groepen}
              schema={schema[0]}
              triggerReload={triggerReload}
            />
          )}
        </Center>
      </AsyncData>
    </Flex>
  );
}
