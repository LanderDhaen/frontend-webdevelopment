import dierenMap from "../shared/DierenMap";
import {
  Card,
  Image,
  Stack,
  CardBody,
  Heading,
  Text,
  Badge,
  Button,
  Center,
  Divider,
} from "@chakra-ui/react";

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
      >
        <Image
          objectFit="cover"
          maxWidth={{ base: "100%", sm: "370px" }}
          src={dier.src}
          alt={dier.src}
        />

        <Stack>
          <CardBody align="start">
            <Heading size="md2">{lesgever.lesgever_naam}</Heading>
            <Divider borderColor={dier.color} borderBottomWidth={2} />
            <Text mb={2}>
              <b>Geboortedatum:</b> {lesgever.geboortedatum}
            </Text>
            <Text mb={2}>
              <b>Groep:</b>{" "}
              <Badge variant="subtle" colorScheme={dier.badgecolor}>
                {lesgever.groep.groep_naam}
              </Badge>
            </Text>
            <Text mb={2}>
              <b>Type lesgever:</b> {lesgever.type}
            </Text>
            <Text mb={2}>
              <b>Aanwezigheidspercentage:</b> {lesgever.aanwezigheidspercentage}
              %
            </Text>
            <Text mb={2}>
              <b>Diploma:</b> {lesgever.diploma}
            </Text>
            <Text mb={2}>
              <b>Email:</b> {lesgever.email}
            </Text>
            <Text mb={2}>
              <b>GSM:</b> {lesgever.GSM}
            </Text>
            <Divider borderColor={dier.color} borderBottomWidth={2} />
            <Button
              variant="outline"
              _hover={{ bg: dier.color, color: "white" }}
              leftIcon={<FaRegTrashAlt />}
              onClick={handleDelete}
            >
              Verwijder deze lesgever
            </Button>
          </CardBody>
        </Stack>
      </Card>
    </Center>
  );
});
