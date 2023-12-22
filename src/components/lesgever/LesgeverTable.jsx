import { useEffect, useState } from "react";
import { Box, RadioGroup, Stack, Radio, useToast } from "@chakra-ui/react";
import { Table, Thead, Tbody, Tr, Th } from "@chakra-ui/react";
import LesgeverTableRow from "./LesgeverTableRow";

export default function LesgeverTable({ lesgevers, color }) {
  const [gekozenLesgever, setGekozenLesgever] = useState(null);
  const [gesorteerdeLesgevers, setGesorteerdeLesgevers] = useState(lesgevers);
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
    { label: "Groep", value: "groep.groep_id" },
    { label: "Type Lesgever", value: "type" },
    { label: "Diploma", value: "diploma" },
  ];

  const types = {
    Lesvrij: 1,
    Redder: 2,
    Verantwoordelijke: 3,
    "Vaste Lesgever": 4,
    "Reserve Lesgever": 5,
  };

  const diplomas = {
    Redder: 1,
    "Leerkracht LO": 2,
    Initiator: 3,
    Animator: 4,
    Geen: 5,
  };

  useEffect(() => {
    const gesorteerd = [...lesgevers].sort((a, b) => {
      switch (sorteerOptie) {
        case "type":
          return types[a.type] - types[b.type] || a.lesgever_id - b.lesgever_id;

        case "diploma":
          return (
            diplomas[a.diploma] - diplomas[b.diploma] ||
            a.lesgever_id - b.lesgever_id
          );

        case "groep.groep_id":
          return (
            a.groep.groep_id - b.groep.groep_id || a.lesgever_id - b.lesgever_id
          );

        default:
          return a.lesgever_id - b.lesgever_id;
      }
    });
    setGesorteerdeLesgevers(gesorteerd);
  }, [lesgevers, sorteerOptie]);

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
                colorScheme={color}
                isChecked={sorteerOptie === optie.value}
              >
                {optie.label}
              </Radio>
            ))}
          </Stack>
        </RadioGroup>
      </Box>
      <Table variant="simple" data-cy="lesgever_table">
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
