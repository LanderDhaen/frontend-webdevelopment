import dierenMap from "../shared/DierenMap";
import {
  Card,
  Image,
  Stack,
  CardBody,
  Heading,
  Text,
  Button,
  Center,
  Divider,
} from "@chakra-ui/react";
import HasRoles from "../HasRoles";

import { FaRegTrashAlt } from "react-icons/fa";
import { useCallback, memo } from "react";

export default memo(function Lesgever({ lesgever, onDelete }) {
  const dier = dierenMap[parseInt(lesgever.groep.groep_id)] || dierenMap[8];

  const handleDelete = useCallback(() => {
    onDelete(lesgever.lesgever_id);
  }, [lesgever.lesgever_id, onDelete]);

  return (
    <Center>
      <Card
        direction={{ base: "column", sm: "row" }}
        overflow="hidden"
        variant="elevated"
        boxShadow="md"
        data-cy="lesgever"
      >
        <Image
          objectFit="cover"
          maxWidth={{ base: "100%", sm: "370px" }}
          src={dier.src}
          alt={dier.src}
        />

        <Stack>
          <CardBody align="start">
            <Heading size="md2" data-cy="lesgever_naam">
              {lesgever.lesgever_naam}
            </Heading>
            <Divider borderColor={dier.color} borderBottomWidth={2} />
            <Text mb={2} data-cy="geboortedatum">
              <b>Geboortedatum:</b> {lesgever.geboortedatum}
            </Text>
            <Text mb={2} data-cy="groep_naam">
              <b>Groep:</b> {lesgever.groep.groep_naam}
            </Text>
            <Text mb={2} data-cy="type">
              <b>Type lesgever:</b> {lesgever.type}
            </Text>
            <Text mb={2} data-cy="aanwezigheidspercentage">
              <b>Aanwezigheidspercentage:</b> {lesgever.aanwezigheidspercentage}
              %
            </Text>
            <Text mb={2} data-cy="diploma">
              <b>Diploma:</b> {lesgever.diploma}
            </Text>
            <Text mb={2} data-cy="email">
              <b>Email:</b> {lesgever.email}
            </Text>
            <Text mb={2} data-cy="gsm">
              <b>GSM:</b> {lesgever.GSM}
            </Text>
            <Divider borderColor={dier.color} borderBottomWidth={2} />
            <HasRoles roles={["admin"]}>
              <Button
                variant="outline"
                _hover={{ bg: dier.color, color: "white" }}
                leftIcon={<FaRegTrashAlt />}
                onClick={handleDelete}
                data-cy="delete_lesgever"
              >
                Verwijder deze lesgever
              </Button>
            </HasRoles>
          </CardBody>
        </Stack>
      </Card>
    </Center>
  );
});
