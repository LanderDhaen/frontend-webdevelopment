import {
  VStack,
  CheckboxGroup,
  Checkbox,
  FormControl,
  Text,
  Divider,
  Box,
} from "@chakra-ui/react";

export default function Filter({ placeholder, onChange, value, opties }) {
  return (
    <VStack align="start" spacing={4} ml={4} mb={4}>
      <FormControl>
        <Text alignContent="center" mb={1} width={200}>
          {placeholder}
        </Text>
        <Divider mt="auto" borderColor="AU.500" />
        <CheckboxGroup
          value={value}
          onChange={(checkboxes) => onChange(checkboxes)}
        >
          <VStack align="start" spacing={2} ml={5}>
            {opties.map((optie, index) => (
              <Checkbox key={index} value={optie} colorScheme="AU">
                {optie}
              </Checkbox>
            ))}
          </VStack>
        </CheckboxGroup>
      </FormControl>
    </VStack>
  );
}
