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
  ModalFooter,
} from "@chakra-ui/react";
import dierenMap from "../shared/DierenMap";
import { useCallback, useState } from "react";
import GroepAvatar from "../shared/GroepAvatar";

export default function LesgeverModal({
  isOpen,
  onClose,
  onSubmit,
  groep,
  lesgevers,
}) {
  const dier = dierenMap[groep.groep_id] || dierenMap[8];

  const createLesgeverList = () => {
    // Sort lesgevers based on the types and lesgever_naam
    const types = {
      Verantwoordelijke: 1,
      "Vaste Lesgever": 2,
      "Reserve lesgever": 3,
      Lesvrij: 4,
    };

    const sortedLesgevers = [...lesgevers].sort((a, b) => {
      const gesorteerd = types[a.type] - types[b.type];
      return gesorteerd === 0
        ? a.lesgever_naam.localeCompare(b.lesgever_naam)
        : gesorteerd;
    });

    // Process sorted lesgevers to create the lesgeverList
    const lesgeverList = [];
    for (let index = 0; index < groep.aantal_lesgevers; index++) {
      if (sortedLesgevers[index]) {
        const { les_lesgever_id, lesgever_naam } = sortedLesgevers[index];
        lesgeverList.push({
          les_lesgever_id,
          lesgever_naam,
          groep_id: groep.groep_id,
        });
      } else {
        const newLesgever = {
          groep_id: groep.groep_id,
        };
        lesgeverList.push(newLesgever);
      }
    }
    return lesgeverList;
  };

  const [lesgeverList, setLesgeverList] = useState(createLesgeverList());

  const label = (index) => {
    if (index === 0 || index === 1) {
      return "Verantwoordelijke";
    }

    if (index === 2) {
      return "Reserve Verantwoordelijke";
    } else {
      return "Lesgever";
    }
  };

  const handleLesgeverChange = (index, value) => {
    const newLesgeverList = [...lesgeverList];
    newLesgeverList[index].lesgever_naam = value;
    setLesgeverList(newLesgeverList);
  };

  const handleOnSubmit = () => {
    const filteredLesgeverList = lesgeverList.filter(
      (lesgever) => lesgever.lesgever_naam
    );
    onSubmit(filteredLesgeverList);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      closeOnOverlayClick={false}
    >
      <ModalOverlay backdropFilter="blur(10px)" />
      <ModalContent>
        <ModalHeader bg={dier.color}>
          <GroepAvatar src={dier.src}></GroepAvatar>
          Voeg lesgevers toe aan de {groep.groep_naam.toLowerCase()}
        </ModalHeader>
        <ModalBody>
          {lesgeverList.map((lesgever, index) => (
            <FormControl key={index} mb={4}>
              <FormLabel>{label(index)}</FormLabel>
              <Input
                placeholder="Geef een naam in"
                defaultValue={lesgever.lesgever_naam || ""}
                onChange={(e) => handleLesgeverChange(index, e.target.value)}
              />
            </FormControl>
          ))}
        </ModalBody>
        <ModalFooter>
          <Button colorScheme={dier.badgecolor} mr={3} onClick={handleOnSubmit}>
            Toevoegen aanschema
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
