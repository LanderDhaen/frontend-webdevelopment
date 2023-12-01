import { Box, Center, SimpleGrid, Text, Button } from "@chakra-ui/react";
import { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  addMonths,
  subMonths,
  eachDayOfInterval,
  getDay,
} from "date-fns";

import AgendaDag from "./AgendaDag";

export default function Agenda({ lessen }) {
  const [huidigeMaand, setHuidigeMaand] = useState(new Date());

  const dagenpermaand = eachDayOfInterval({
    start: startOfMonth(huidigeMaand),
    end: endOfMonth(huidigeMaand),
  });

  const startdag = getDay(startOfMonth(huidigeMaand));

  const prevMonth = () => {
    setHuidigeMaand(subMonths(huidigeMaand, 1));
  };

  const nextMonth = () => {
    setHuidigeMaand(addMonths(huidigeMaand, 1));
  };

  const weekdagen = [
    "Maandag",
    "Dinsdag",
    "Woensdag",
    "Donderdag",
    "Vrijdag",
    "Zaterdag",
    "Zondag",
  ];

  return (
    <Box p={4}>
      <Center>
        <Text fontSize="2xl" fontWeight="bold" mb={2}>
          {format(huidigeMaand, "MMMM yyyy")}
        </Text>
      </Center>
      <Center mt={4}>
        <Button variant="outline" onClick={prevMonth} mr={2}>
          Vorige maand
        </Button>
        <Button variant="outline" onClick={nextMonth}>
          Volgende maand
        </Button>
      </Center>
      <SimpleGrid columns={7} spacing={2}>
        {weekdagen.map((day) => (
          <Box key={day} p={2} fontWeight="bold">
            {day}
          </Box>
        ))}
        {Array.from({ length: startdag }).map((_, index) => (
          <Box key={`empty-${index}`} p={2} />
        ))}
        {dagenpermaand.map((dag) => (
          <AgendaDag key={dag.toString()} dag={dag} lessen={lessen} />
        ))}
      </SimpleGrid>
    </Box>
  );
}
