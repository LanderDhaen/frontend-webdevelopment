import { memo, useCallback } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import {
  Center,
  Image,
  Heading,
  Text,
  Badge,
  Button,
  Stack,
  Flex,
} from "@chakra-ui/react";

const Lesgever = memo(({ lesgever, onDelete }) => {
  const handleDelete = useCallback(() => {
    onDelete(lesgever.lesgever_id);
  }, [lesgever.lesgever_id, onDelete]);

  return (
    <Center>
      <Flex
        width="700px"
        borderWidth="1px"
        borderRadius="lg"
        overflow="hidden"
        boxShadow="md"
        p="4"
        textAlign="center"
        direction={{ base: "column", sm: "row" }}
      >
        <Image
          src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
          alt={lesgever.lesgever_naam}
          borderRadius="md"
          mr={{ base: 0, sm: 4 }}
          mb={{ base: 4, sm: 0 }}
          maxW={{ base: "100%", sm: "300px" }}
          objectFit="cover"
        />
        <Stack align="start">
          <Heading as="h2" size="lg" mb="2">
            {lesgever.lesgever_naam}
          </Heading>
          <Text mb="2">
            <b>Geboortedatum:</b> {lesgever.geboortedatum}
          </Text>
          <Text mb="2">
            <b>Groep:</b>{" "}
            <Badge colorScheme="AU">{lesgever.groep.groep_naam}</Badge>
          </Text>
          <Text mb="2">
            <b>Type lesgever:</b> {lesgever.type}
          </Text>
          <Text mb="2">
            <b>Aanwezigheidspercentage:</b> {lesgever.aanwezigheidspercentage}%
          </Text>
          <Text mb="2">
            <b>Diploma:</b> {lesgever.diploma}
          </Text>
          <Text mb="2">
            <b>Email:</b> {lesgever.email}
          </Text>
          <Text mb="2">
            <b>GSM:</b> {lesgever.GSM}
          </Text>
          <Button
            colorScheme="red"
            leftIcon={<FaRegTrashAlt />}
            onClick={handleDelete}
            mt="4"
          >
            Verwijder deze lesgever
          </Button>
        </Stack>
      </Flex>
    </Center>
  );
});

export default Lesgever;
