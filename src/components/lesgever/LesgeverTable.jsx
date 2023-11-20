// Main component file
import { useState } from "react";
import { Box, RadioGroup, Stack, Radio, useToast } from "@chakra-ui/react";
import { Table, Thead, Tbody, Tr, Th } from "@chakra-ui/react";
import LesgeverTableRow from "./LesgeverTableRow";

export default function LesgeverTable({ lesgevers }) {
  const [gekozenLesgever, setGekozenLesgever] = useState(null);
  const [sorteerOptie, setSorteerOptie] = useState("lesgever_naam");
  const toast = useToast();

  console.log(sorteerOptie);

  const handleGekozenLesgever = (lesgever) => {
    setGekozenLesgever(lesgever);
  };

  const handleSorteerOptie = (value) => {
    setSorteerOptie(value);
    toonToast(
      `Lesgevers gesorteerd op ${sorteerOpties
        .find((optie) => optie.value === value)
        .label.toLowerCase()}`
    );
  };

  const sorteerOpties = [
    { label: "Naam", value: "lesgever_naam" },
    { label: "Groep", value: "groep.id" },
    { label: "Type Lesgever", value: "type" },
    { label: "Diploma", value: "diploma" },
  ];

  const gesorteerdeLesgevers = [...lesgevers].sort((a, b) => {
    if (sorteerOptie === "type") {
      const types = {
        Lesvrij: 1,
        Redder: 2,
        Verantwoordelijke: 3,
        "Vaste lesgever": 4,
        "Reserve lesgever": 5,
      };

      return (
        types[a[sorteerOptie]] - types[b[sorteerOptie]] ||
        a.lesgever_id - b.lesgever_id
      );
    } else if (sorteerOptie === "diploma") {
      const diploma = {
        Redder: 1,
        "Leerkracht LO": 2,
        Initiator: 3,
        Animator: 4,
        Geen: 5,
      };

      return (
        diploma[a[sorteerOptie]] - diploma[b[sorteerOptie]] ||
        a.lesgever_id - b.lesgever_id
      );
    } else if (sorteerOptie === "lesgever_naam") {
      return (
        a[sorteerOptie].localeCompare(b[sorteerOptie]) ||
        a.lesgever_id - b.lesgever_id
      );
    } else if (sorteerOptie === "groep") {
      return (
        a.groep.groep_id - b.groep.groep_id || a.lesgever_id - b.lesgever_id
      );
    } else {
      return a[sorteerOptie] - b[sorteerOptie] || a.lesgever_id - b.lesgever_id;
    }
  });

  const toonToast = (message) => {
    toast({
      position: "top",
      description: message,
      status: "success",
      duration: 1000,
      isClosable: true,
    });
  };

  return (
    <div>
      <Box mb="4" textAlign="center">
        <RadioGroup
          value={sorteerOptie}
          onChange={(value) => handleSorteerOptie(value)}
        >
          <Stack spacing={4} direction="row" justify="center">
            {sorteerOpties.map((optie) => (
              <Radio
                key={optie.value}
                value={optie.value}
                colorScheme="AU"
                isChecked={sorteerOptie === optie.value}
              >
                {optie.label}
              </Radio>
            ))}
          </Stack>
        </RadioGroup>
      </Box>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Naam</Th>
            <Th>Groep</Th>
            <Th>Type Lesgever</Th>
            <Th>Diploma</Th>
          </Tr>
        </Thead>
        <Tbody>
          {gesorteerdeLesgevers.map((lesgever) => (
            <LesgeverTableRow
              key={lesgever.lesgever_id}
              lesgever={lesgever}
              gekozenLesgever={gekozenLesgever}
              handleGekozenLesgever={handleGekozenLesgever}
            />
          ))}
        </Tbody>
      </Table>
    </div>
  );
}
