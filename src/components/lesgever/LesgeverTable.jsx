// Main component file
import { useState } from "react";
import { Box, RadioGroup, Stack, Radio, useToast } from "@chakra-ui/react";
import { Table, Thead, Tbody, Tr, Th } from "@chakra-ui/react";
import LesgeverTableRow from "./LesgeverTableRow";

export default function LesgeverTable({ lesgevers }) {
  const [gekozenLesgever, setGekozenLesgever] = useState(null);
  const [sorteerOptie, setSorteerOptie] = useState("lesgever_naam");
  const toast = useToast();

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
    { label: "Type lesgever", value: "type" },
    { label: "Diploma", value: "diploma" },
  ];

  const gesorteerdeLesgevers = [...lesgevers].sort((a, b) => {
    if (a[sorteerOptie] < b[sorteerOptie]) {
      return -1;
    } else if (a[sorteerOptie] > b[sorteerOptie]) {
      return 1;
    }

    // Sorteren op lesgever_id als waarden gelijk zijn.

    if (a["lesgever_id"] < b["lesgever_id"]) {
      return -1;
    } else if (a["lesgever_id"] > b["lesgever_id"]) {
      return 1;
    }

    return 0;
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
                colorScheme="teal"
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
