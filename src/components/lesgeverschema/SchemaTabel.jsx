import {
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import LesgeverModal from "./LesgeverModal";

export default function SchemaTabel({ lesgevers, groep, onLesgeversUpdated }) {
  const [gesorteerdeLesgevers, setGesorteerdeLesgevers] = useState(lesgevers);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleUpdatedLesgevers = (updatedLesgevers) => {
    const updatedLesgeversWithGroep = updatedLesgevers.map(
      (updatedLesgever) => ({
        ...updatedLesgever,
        groep_id: groep.groep_id,
      })
    );
    closeModal();
    onLesgeversUpdated(updatedLesgeversWithGroep);
  };

  const types = {
    Lesvrij: 1,
    Redder: 2,
    Verantwoordelijke: 3,
    "Vaste Lesgever": 4,
    "Reserve lesgever": 5,
  };

  useEffect(() => {
    const gesorteerd = [...lesgevers].sort((a, b) => {
      const gesorteerd = types[a.type] - types[b.type];
      return gesorteerd === 0
        ? a.lesgever_naam.localeCompare(b.lesgever_naam)
        : gesorteerd;
    });

    setGesorteerdeLesgevers(gesorteerd);
  }, [lesgevers]);

  return (
    <TableContainer>
      <Table size="sm" onClick={openModal} style={{ cursor: "pointer" }}>
        <TableCaption placement="top" mt={0}>
          {groep.groep_naam}
        </TableCaption>
        <Tbody>
          {gesorteerdeLesgevers.map((lesgever) => (
            <Tr key={lesgever.lesgever_id}>
              <Td textAlign="center">{lesgever.lesgever_naam}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>

      <LesgeverModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleUpdatedLesgevers}
        groep={groep}
        lesgevers={gesorteerdeLesgevers}
      />
    </TableContainer>
  );
}
