import {
  Center,
  SimpleGrid,
  TableContainer,
  Tbody,
  Table,
  Tr,
  Td,
  TableCaption,
} from "@chakra-ui/react";

import { useToast } from "@chakra-ui/react";

import useSWRMutation from "swr/mutation";
import { save } from "../../api";

import Logo from "../../assets/images/Logo.png";
import GroepAvatar from "../shared/GroepAvatar";
import SchemaTabel from "./SchemaTabel";
import dierenMap from "../shared/DierenMap";

export default function Lesgeverschema({ lesgevers, schema, groepen }) {
  const { trigger: updateSchema, error: updateSchemaError } = useSWRMutation(
    "lesgeverschemas",
    save
  );

  const toast = useToast();

  const toonToast = (message, status) => {
    toast({
      position: "top",
      title: message,
      status: status,
      duration: 3000,
      isClosable: true,
    });
  };

  const gesorteerdeLesgevers = (groep_id) => {
    const groep = schema.groepen.find((g) => g.groep_id_schema === groep_id);
    if (groep) {
      return groep.lesgevers;
    } else {
      return [];
    }
  };

  const checkUpdatedLesgevers = (updatedLesgevers) => {
    updatedLesgevers.forEach((updatedLesgever) => {
      if (
        lesgevers.some(
          (lesgever) =>
            lesgever.lesgever_naam.toLowerCase() ===
            updatedLesgever.lesgever_naam.toLowerCase()
        )
      ) {
        updateSchema({
          les_id: schema.les_id,
          groep_id: updatedLesgever.groep_id,
          lesgever_id: lesgevers.find(
            (lesgever) =>
              lesgever.lesgever_naam.toLowerCase() ===
              updatedLesgever.lesgever_naam.toLowerCase()
          ).lesgever_id,
        });

        toonToast(
          `Lesgever ${updatedLesgever.lesgever_naam} is toegewezen`,
          "success"
        );
      } else {
        toonToast(
          `Lesgever ${updatedLesgever.lesgever_naam} bestaat niet`,
          "error"
        );
      }
    });
  };

  return (
    <Center flex={1}>
      <SimpleGrid templateColumns="repeat(3, 1fr)" gap={2}>
        {groepen.map((groep) => (
          <TableContainer
            key={groep.groep_id}
            borderWidth={2}
            borderColor={dierenMap[groep.groep_id].color}
          >
            <Table size="sm">
              <TableCaption
                placement="top"
                mt={0}
                bg={dierenMap[groep.groep_id].color}
                textColor="white"
              >
                {groep.groep_naam}
              </TableCaption>
              <Tbody>
                <Tr style={{ verticalAlign: "top" }}>
                  <Td>
                    <SchemaTabel
                      lesgevers={gesorteerdeLesgevers(groep.groep_id)}
                      groep={groep}
                      onLesgeversUpdated={checkUpdatedLesgevers}
                    />
                  </Td>
                  <Td>
                    <SchemaTabel
                      lesgevers={gesorteerdeLesgevers(groep.groep_id)}
                      groep={groep}
                      onLesgeversUpdated={checkUpdatedLesgevers}
                    />
                  </Td>
                </Tr>
              </Tbody>
            </Table>
          </TableContainer>
        ))}
      </SimpleGrid>
    </Center>
  );
}
