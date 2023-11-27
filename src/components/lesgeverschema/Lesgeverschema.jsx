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

import { useCallback } from "react";
import useSWRMutation from "swr/mutation";
import { post, updateById } from "../../api";
import SchemaTabel from "./SchemaTabel";
import dierenMap from "../shared/DierenMap";

export default function Lesgeverschema({
  lesgevers,
  schema,
  groepen,
  triggerReload,
}) {
  const { trigger: createSchema, error: updateSchemaError } = useSWRMutation(
    "lesgeverschemas",
    post
  );

  const { trigger: updateSchema, error: deleteSchemaError } = useSWRMutation(
    "lesgeverschemas",
    updateById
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

  const checkCreatedLesgevers = useCallback(
    async (createdLesgevers) => {
      for (const createdLesgever of createdLesgevers) {
        const existingLesgever = lesgevers.find(
          (lesgever) =>
            lesgever.lesgever_naam.toLowerCase() ===
            createdLesgever.lesgever_naam.toLowerCase()
        );

        if (existingLesgever) {
          await createSchema({
            les_id: schema.les_id,
            groep_id: createdLesgever.groep_id,
            lesgever_id: existingLesgever.lesgever_id,
          });

          toonToast(
            `Lesgever ${createdLesgever.lesgever_naam} is toegewezen`,
            "success"
          );
          triggerReload();
        } else {
          toonToast(
            `Lesgever ${createdLesgever.lesgever_naam} bestaat niet`,
            "error"
          );
        }
      }
    },
    [lesgevers, schema.les_id, updateSchema, toonToast]
  );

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
                      onLesgeversCreated={checkCreatedLesgevers}
                    />
                  </Td>
                  <Td>
                    <SchemaTabel
                      lesgevers={gesorteerdeLesgevers(groep.groep_id)}
                      groep={groep}
                      onLesgeversCreated={checkCreatedLesgevers}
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
