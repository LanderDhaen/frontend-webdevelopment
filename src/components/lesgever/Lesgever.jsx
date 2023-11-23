import { memo, useCallback } from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import {
  Box,
  Center,
  Image,
  Heading,
  Text,
  Badge,
  Button,
  Stack,
  Flex,
} from "@chakra-ui/react";

import logo from "../../assets/images/Logo.png";

const Lesgever = memo(({ lesgever, onDelete }) => {
  const handleDelete = useCallback(() => {
    onDelete(lesgever.lesgever_id);
  }, [lesgever.lesgever_id, onDelete]);

  return (
    <Box>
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
            src={logo}
            alt={logo}
            borderRadius="lg"
            mr={{ base: 0, sm: 4 }}
            mb={{ base: 4, sm: 0 }}
            maxW={{ base: "100%", sm: "300px" }}
            maxH={{ base: "300px", sm: "auto" }}
            objectFit="contain"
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
              <b>Aanwezigheidspercentage:</b> {lesgever.aanwezigheidspercentage}
              %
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
    </Box>
  );
});

export default Lesgever;
