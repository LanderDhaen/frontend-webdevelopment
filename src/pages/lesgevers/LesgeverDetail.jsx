import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID } from "../../api";
import AsyncData from "../../components/AsyncData";
import Lesgever from "../../components/lesgever/Lesgever";
import Broodkruimels from "../../components/shared/Broodkruimels";
import { Flex, Center } from "@chakra-ui/react";

export default function LesgeverDetail() {
  const { id } = useParams();

  const {
    data: lesgever,
    isLoading,
    error,
  } = useSWR(id ? ["lesgevers", id] : null, getByID);

  const broodkruimels = lesgever
    ? [
        { link: "lesgevers", label: "Lesgevers" },
        {
          link: `lesgevers/${lesgever.lesgever_id}`,
          label: lesgever.lesgever_naam,
        },
      ]
    : [];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData loading={isLoading} error={error}>
        {lesgever && <Broodkruimels broodkruimels={broodkruimels} />}
        <Center flex="1">{lesgever && <Lesgever lesgever={lesgever} />}</Center>
      </AsyncData>
    </Flex>
  );
}
