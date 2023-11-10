import { useState } from "react";
import { Link } from "react-router-dom";
import { Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";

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
              className={gekozenLesgever === lesgever ? "selected" : ""}
            >
              <Td>
                <Link
                  to={{
                    pathname: `/lesgevers/${lesgever.lesgever_id}`,
                  }}
                >
                  {lesgever.lesgever_naam}
                </Link>
              </Td>
              <Td>{lesgever.type}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </div>
  );
}
