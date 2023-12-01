import { useState, useEffect } from "react";
import useSWRMutation from "swr/mutation";
import { post } from "../../api";
import { useNavigate } from "react-router";
import {
  Box,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Checkbox,
  ButtonGroup,
  TableCaption,
} from "@chakra-ui/react";
import { useCallback } from "react";

export default function LesgeverschemaForm({ lesgevers, lessen, schemas }) {
  const [les, setLes] = useState(null);
  const [gekozenLesgevers, setGekozenLesgevers] = useState([]);
  const [gesorteerdeLesgevers, setGesorteerdeLesgevers] = useState(lesgevers);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { trigger: createSchema, error: updateSchemaError } = useSWRMutation(
    "lesgeverschemas",
    post
  );

  console.log(gekozenLesgevers);

  const navigate = useNavigate();

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const filterLessen = (lessen, schemas) => {
    const lessenmetschemas = schemas.map((schema) => schema.les_id);
    const lessenzonderschemas = lessen.filter(
      (les) => !lessenmetschemas.includes(les.les_id)
    );
    return lessenzonderschemas;
  };

  const handleLesClick = (les_id) => {
    setLes(les_id);
    closeModal();
  };

  const handleCheckboxChange = (lesgever) => {
    setGekozenLesgevers((prev) =>
      prev.some((lg) => lg.lesgever_id === lesgever.lesgever_id)
        ? prev.filter((lg) => lg.lesgever_id !== lesgever.lesgever_id)
        : [...prev, lesgever]
    );
  };

  const handleCreateSchema = useCallback(
    async (gekozenLesgevers) => {
      for (const lesgever of gekozenLesgevers) {
        await createSchema({
          les_id: les,
          groep_id: lesgever.groep.groep_id,
          lesgever_id: lesgever.lesgever_id,
        });
      }
      navigate("/lesgeverschemas/");
    },
    [createSchema, les, navigate]
  );

  const lessenzonderschemas = filterLessen(lessen, schemas);

  // Laden van de modal bij het openen van de pagina

  useEffect(() => {
    openModal();
  }, []);

  useEffect(() => {
    const gesorteerd = [...lesgevers].sort((a, b) => {
      const gesorteerd = a.groep.groep_id - b.groep.groep_id;
      return gesorteerd === 0
        ? a.lesgever_naam.localeCompare(b.lesgever_naam)
        : gesorteerd;
    });

    setGesorteerdeLesgevers(gesorteerd);
  }, [lesgevers]);

  return (
    <Box>
      <Modal
        closeOnOverlayClick={false}
        isOpen={isModalOpen}
        onClose={closeModal}
      >
        <ModalOverlay backdropFilter="blur(10px)" />
        <ModalContent>
          <ModalHeader>
            Kies de les waarvoor je een schema wil maken!
          </ModalHeader>
          <ModalBody>
            <ButtonGroup spacing={4}>
              {lessenzonderschemas.map((les) => (
                <Button
                  key={les.les_id}
                  onClick={() => handleLesClick(les.les_id)}
                >
                  Les {les.les_id}
                </Button>
              ))}
            </ButtonGroup>
          </ModalBody>
        </ModalContent>
      </Modal>
      {les && (
        <Table>
          <TableCaption placement="top" mt={0}>
            Lesgevers zijn gesorteerd op groep
          </TableCaption>
          <Thead>
            <Tr>
              <Th>Checkbox</Th>
              <Th>Naam</Th>
              <Th>Groep</Th>
              <Th>Type lesgever</Th>
            </Tr>
          </Thead>
          <Tbody>
            {gesorteerdeLesgevers.map((lesgever) => (
              <Tr key={lesgever.lesgever_id}>
                <Td>
                  <Checkbox
                    isChecked={gekozenLesgevers.some(
                      (lg) => lg.lesgever_id === lesgever.lesgever_id
                    )}
                    onChange={() => handleCheckboxChange(lesgever)}
                  />
                </Td>
                <Td>{lesgever.lesgever_naam}</Td>
                <Td>{lesgever.groep.groep_naam}</Td>
                <Td>{lesgever.type}</Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      )}
      {les && (
        <Button mt={4} onClick={() => handleCreateSchema(gekozenLesgevers)}>
          Maak een schema aan!
        </Button>
      )}
    </Box>
  );
}
