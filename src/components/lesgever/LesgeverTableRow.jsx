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
  Box,
} from "@chakra-ui/react";

import Aanwezigheidsbadge from "../shared/Aanwezigheidsbadge";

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
        <Box display="flex" alignItems="center">
          <Link
            to={{
              pathname: `/lesgevers/${lesgever.lesgever_id}`,
            }}
          >
            {lesgever.lesgever_naam}
          </Link>
          <Box ml={2}>
            <Aanwezigheidsbadge
              aanwezigheidspercentage={lesgever.aanwezigheidspercentage}
            />
          </Box>
        </Box>
      </Td>
      <Td cursor="pointer" onMouseEnter={onOpen} onMouseLeave={onClose}>
        <Popover isOpen={isOpen} placement="right">
          <PopoverTrigger>
            <span>{lesgever.groep.groep_naam}</span>
          </PopoverTrigger>
          <PopoverContent color="white" bg="AU.500" alignItems="center">
            <PopoverArrow bg="AU.500" />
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
