import { useParams } from "react-router-dom";
import useSWR from "swr";
import { getByID } from "../../api";
import AsyncData from "../../components/AsyncData";
import Lesvoorbereiding from "../../components/lesvoorbereiding/Lesvoorbereiding";
import Broodkruimels from "../../components/shared/Broodkruimels";
import { Flex, Center } from "@chakra-ui/react";

export default function LesvoorbereidingDetail() {
  const { id } = useParams();

  const {
    data: lesvoorbereiding,
    isLoading,
    error,
  } = useSWR(id ? ["lesvoorbereidingen", id] : null, getByID);

  const broodkruimels = lesvoorbereiding
    ? [
        { link: "lesvoorbereidingen", label: "Lesvoorbereidingen" },
        {
          link: `lesvoorbereidingen/${lesvoorbereiding.lesvoorbereiding_id}`,
          label: lesvoorbereiding.lesvoorbereiding_naam,
        },
      ]
    : [];

  return (
    <Flex flex="1" flexDirection="column">
      <AsyncData loading={isLoading} error={error}>
        {lesvoorbereiding && <Broodkruimels broodkruimels={broodkruimels} />}
        <Center flex="1">
          {lesvoorbereiding && (
            <Lesvoorbereiding lesvoorbereiding={lesvoorbereiding} />
          )}
        </Center>
      </AsyncData>
    </Flex>
  );
}
