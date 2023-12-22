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

import dierenMap from "../shared/DierenMap";
import Aanwezigheidsbadge from "../shared/Aanwezigheidsbadge";
import GroepAvatar from "../shared/GroepAvatar";

export default function LesgeverTableRow({ lesgever, gekozenLesgever }) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const dier = dierenMap[lesgever.groep.groep_id] || dierenMap[8];

  return (
    <Tr
      key={lesgever.lesgever_id}
      className={gekozenLesgever === lesgever ? "selected" : ""}
    >
      <Td>
        <Box display="flex" alignItems="center">
          <GroepAvatar id={lesgever.groep.groep_id} />
          <Link
            to={{
              pathname: `/lesgevers/${lesgever.lesgever_id}`,
            }}
          >
            <Box ml={2} data-cy={`lesgever_${lesgever.lesgever_naam}`}>
              {lesgever.lesgever_naam}
              <Aanwezigheidsbadge
                aanwezigheidspercentage={lesgever.aanwezigheidspercentage}
                color={dier.badgecolor}
              />
            </Box>
          </Link>
        </Box>
      </Td>
      <Td cursor="pointer" onMouseEnter={onOpen} onMouseLeave={onClose}>
        <Popover isOpen={isOpen} placement="right">
          <PopoverTrigger>
            <span>{lesgever.groep.groep_naam}</span>
          </PopoverTrigger>
          <PopoverContent color="white" bg={dier.color} alignItems="center">
            <PopoverArrow bg={dier.color} />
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
