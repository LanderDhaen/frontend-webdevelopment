import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  Button,
  FormControl,
  FormLabel,
  Input,
  IconButton,
  Flex,
} from "@chakra-ui/react";
import dierenMap from "../shared/DierenMap";
import { useCallback, useState } from "react";
import { FaTrash } from "react-icons/fa";

export default function LesgeverModal({
  isOpen,
  onClose,
  onSubmit,
  groep,
  lesgevers,
}) {
  const dier = dierenMap[groep.groep_id] || dierenMap[8];
  const [createdLesgevers, SetCreatedLesgevers] = useState([...lesgevers]);

  const handleLesgeverChange = (index, value) => {
    const created = [...createdLesgevers];
    created[index] = { ...created[index], lesgever_naam: value };
    SetCreatedLesgevers(created);
  };

  const maakLesgeverInput = () => {
    const lesgeverInputs = [];

    for (let index = 0; index < groep.aantal_lesgevers; index++) {
      const lesgever = lesgevers[index] || null;

      let label = "Lesgever";

      if (index === 0 || index === 1) {
        label = "Verantwoordelijke";
      } else if (index === 2) {
        label = "Reserve Verantwoordelijke";
      }

      if (lesgever) {
        lesgeverInputs.push(
          <FormControl key={index} mb={4}>
            <FormLabel>{label}</FormLabel>
            <Flex>
              <Input defaultValue={lesgever.lesgever_naam} isReadOnly={true} />
              <IconButton icon={<FaTrash />} colorScheme="red" ml={2} />
            </Flex>
          </FormControl>
        );
      } else {
        lesgeverInputs.push(
          <FormControl key={index} mb={4}>
            <FormLabel>{label}</FormLabel>
            <Input
              placeholder="Geef een naam in"
              onChange={(e) => handleLesgeverChange(index, e.target.value)}
            />
          </FormControl>
        );
      }
    }

    lesgeverInputs.push(
      <Button
        key="submit"
        type="submit"
        colorScheme={dier.badgecolor}
        mt={5}
        mb={5}
        onClick={() => onSubmit(createdLesgevers)}
      >
        Toevoegen aan schema
      </Button>
    );

    return lesgeverInputs;
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay backdropFilter="blur(10px)" />
      <ModalContent>
        <ModalHeader bg={dier.color}>
          Voeg lesgevers toe aan de {groep.groep_naam.toLowerCase()}
        </ModalHeader>
        <ModalBody>{maakLesgeverInput()}</ModalBody>
      </ModalContent>
    </Modal>
  );
}
