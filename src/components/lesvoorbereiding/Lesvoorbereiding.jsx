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
import { Link } from "react-router-dom";

export default function Lesvoorbereiding({ lesvoorbereiding }) {
  const dier =
    dierenMap[parseInt(lesvoorbereiding.groep.groep_id)] || dierenMap[8];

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
          maxWidth={{ base: "100%", sm: "350px" }}
          src={dier.src}
          alt={dier.alt}
        ></Image>
        <Stack>
          <CardBody align="start">
            <Heading size="md2" color={dier.color}>
              {lesvoorbereiding.lesvoorbereiding_naam}
            </Heading>
            <Divider borderColor={dier.color} borderBottomWidth={2} />
            <Text mb={2}>
              <b>Lestype: </b> {lesvoorbereiding.lesvoorbereiding_type}
            </Text>
            <Text mb={2}>
              <b>Les: </b> Het is les {lesvoorbereiding.les.les_id} van de reeks
            </Text>
            <Text mb={2}>
              <b>Groep: </b>{" "}
              <Badge variant="subtle" colorScheme={dier.badgecolor}>
                {lesvoorbereiding.groep.groep_naam}
              </Badge>
            </Text>
            <Text mb={2}>
              <b>Beschrijving: </b> {lesvoorbereiding.groep.beschrijving}
            </Text>
            <Text mb={2}>
              <b>Aantal lesgevers: </b>{" "}
              {lesvoorbereiding.groep.aantal_lesgevers}
            </Text>
            <Divider borderColor={dier.color} borderBottomWidth={2} />
            <Button
              variant="outline"
              as={Link}
              to={lesvoorbereiding.link_to_PDF}
              _hover={{ bg: dier.color, color: "white" }}
            >
              Link naar de PDF
            </Button>
          </CardBody>
        </Stack>
      </Card>
    </Center>
  );
}
