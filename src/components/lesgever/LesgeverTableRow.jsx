import { Link } from "react-router-dom";
import {
  Tr,
  Td,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  PopoverArrow,
  PopoverFooter,
  useDisclosure,
} from "@chakra-ui/react";

export default function LesgeverTableRow({
  lesgever,
  gekozenLesgever,
  handleGekozenLesgever,
}) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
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
      <Td cursor="pointer" onMouseEnter={onOpen} onMouseLeave={onClose}>
        <Popover isOpen={isOpen} placement="right">
          <PopoverTrigger>
            <span>{lesgever.groep.groep_naam}</span>
          </PopoverTrigger>
          <PopoverContent color="white" bg="#08b8a9" alignItems="center">
            <PopoverArrow bg="#08b8a9" />
            <PopoverBody align="center">
              {lesgever.groep.beschrijving}
            </PopoverBody>
            <PopoverFooter align="center">
              <b>Aantal lesgevers: </b>
              {lesgever.groep.aantal_lesgevers}
            </PopoverFooter>
          </PopoverContent>
        </Popover>
      </Td>
      <Td>{lesgever.type}</Td>
      <Td>{lesgever.diploma}</Td>
    </Tr>
  );
}
