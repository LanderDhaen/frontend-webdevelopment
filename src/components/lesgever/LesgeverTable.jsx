import { useState } from "react";
import { Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";
import Lesgever from "./Lesgever";

export default function LesgeverTable({ groep, lesgevers }) {
  const [gekozenLesgever, setGekozenLesgever] = useState(null);

  const handleGekozenLesgever = (lesgever) => {
    setGekozenLesgever(lesgever);
  };

  return (
    <div>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Naam</Th>
            <Th>Type Lesgever</Th>
          </Tr>
        </Thead>
        <Tbody>
          {lesgevers.map((lesgever) => (
            <Tr
              key={lesgever.lesgever_id}
              onClick={() => handleGekozenLesgever(lesgever)}
              className={gekozenLesgever === lesgever ? "selected" : ""}
            >
              <Td>{lesgever.lesgever_naam}</Td>
              <Td>{lesgever.type}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
      <br />
      <div>{gekozenLesgever && <Lesgever lesgever={gekozenLesgever} />}</div>
    </div>
  );
}
