import { useParams, useNavigate } from "react-router-dom";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getByID, deleteById } from "../../api";
import AsyncData from "../../components/AsyncData";
import Lesgever from "../../components/lesgever/Lesgever";
import Broodkruimels from "../../components/shared/Broodkruimels";
import { Flex, Center } from "@chakra-ui/react";

export default function LesgeverDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: lesgever,
    isLoading,
    error,
  } = useSWR(id ? ["lesgevers", id] : null, getByID);

  const { trigger: deleteLesgever, error: deleteError } = useSWRMutation(
    "lesgevers",
    deleteById,
    {
      onSuccess: () => {
        navigate("/lesgevers/lijst");
      },
    }
  );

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
      <AsyncData loading={isLoading} error={error || deleteError}>
        {lesgever && <Broodkruimels broodkruimels={broodkruimels} />}
        <Center flex="1">
          {lesgever && (
            <Lesgever lesgever={lesgever} onDelete={deleteLesgever} />
          )}
        </Center>
      </AsyncData>
    </Flex>
  );
}
