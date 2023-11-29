import { Badge, Text, VStack, Box } from "@chakra-ui/react";

export default function Aanwezigheid({ les, schemas }) {
  // Check if the les.les_id matches any les_id in the schema
  const isMatch = schemas.some((schema) => schema.les_id === les.les_id);

  return (
    <Box
      borderWidth="1px"
      borderRadius="lg"
      p={4}
      boxShadow="md"
      width="300px" // Adjust the width as needed
      key={les.les_id}
    >
      <VStack align="start" spacing={2}>
        <Badge colorScheme={isMatch ? "green" : "red"}>
          {isMatch ? "Aanwezig" : "Afwezig"}
        </Badge>
        <Text fontSize="lg" fontWeight="bold">{`Les ${les.les_id}`}</Text>
        <Text>{`Datum: ${les.datum}`}</Text>
      </VStack>
    </Box>
  );
}
