import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Divider,
} from "@chakra-ui/react";
import dierenMap from "../shared/DierenMap";
import { useState } from "react";

export default function LesgeverModal({
  isOpen,
  onClose,
  onSubmit,
  groep,
  lesgevers,
}) {
  const dier = dierenMap[groep.groep_id] || dierenMap[8];
  const [updatedLesgevers, setUpdatedLesgevers] = useState([...lesgevers]);

  const handleLesgeverChange = (index, value) => {
    const updated = [...updatedLesgevers];
    updated[index] = { ...updated[index], lesgever_naam: value };
    setUpdatedLesgevers(updated);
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
            <Input
              defaultValue={lesgever.lesgever_naam}
              onChange={(e) => handleLesgeverChange(index, e.target.value)}
            />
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
        onClick={() => onSubmit(updatedLesgevers)}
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
