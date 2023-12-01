import { Box, Text } from "@chakra-ui/react";
import { format, isSameDay } from "date-fns";

export default function AgendaDag({ dag, lessen }) {
  const match = lessen.find((les) => isSameDay(new Date(les.datum), dag));

  return (
    <Box
      key={dag.toString()}
      p={2}
      borderWidth="1px"
      borderRadius="md"
      bg={match ? "red.200" : isSameDay(dag, new Date()) ? "teal.200" : "white"}
      h="80px"
      textAlign="center"
      position="relative"
    >
      <Text
        fontSize="sm"
        color={isSameDay(dag, new Date()) ? "white" : "black"}
      >
        {format(dag, "d")}
      </Text>
      {match && (
        <Text fontSize="sm" color="black" mt={1}>
          lesdag {match.les_id}
        </Text>
      )}
    </Box>
  );
}
