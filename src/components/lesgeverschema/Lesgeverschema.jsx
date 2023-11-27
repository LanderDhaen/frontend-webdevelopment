import {
  Center,
  SimpleGrid,
  TableContainer,
  Tbody,
  Table,
  Tr,
  Td,
  TableCaption,
  Box,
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
      // Controleren of de input wel een lesgever is
      for (const createdLesgever of createdLesgevers) {
        const existingLesgever = lesgevers.find(
          (lesgever) =>
            lesgever.lesgever_naam.toLowerCase() ===
            createdLesgever.lesgever_naam.toLowerCase()
        );

        if (existingLesgever) {
          if (createdLesgever.les_lesgever_id) {
            // Als het les_lesgever_id bestaat, update het schema met de nieuwe lesgever
            await updateSchema({
              id: createdLesgever.les_lesgever_id,
              les_id: schema.les_id,
              groep_id: createdLesgever.groep_id,
              lesgever_id: existingLesgever.lesgever_id,
            });

            toonToast(
              `Lesgever ${createdLesgever.lesgever_naam} is geüpdatet`,
              "success"
            );
          } else {
            // Als het les_lesgever_id niet bestaat, maak een nieuw schema aan met de lesgever
            await createSchema({
              les_id: schema.les_id,
              groep_id: createdLesgever.groep_id,
              lesgever_id: existingLesgever.lesgever_id,
            });

            toonToast(
              `Lesgever ${createdLesgever.lesgever_naam} is toegewezen`,
              "success"
            );
          }

          triggerReload();
        } else {
          toonToast(
            `Lesgever ${createdLesgever.lesgever_naam} bestaat niet`,
            "error"
          );
        }
      }
    },
    [
      lesgevers,
      schema.les_id,
      updateSchema,
      createSchema,
      toonToast,
      triggerReload,
    ]
  );
  return (
    <Center flex={1}>
      <SimpleGrid
        templateColumns={{
          base: "1fr",
          sm: "1fr",
          md: "repeat(2, 1fr)",
          lg: "repeat(3, 1fr)",
        }}
        gap={2}
        mb={4}
      >
        {groepen.map((groep) => (
          <Box key={groep.groep_id}>
            <TableContainer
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
                        onSubmit={checkCreatedLesgevers}
                      />
                    </Td>
                    <Td>
                      <SchemaTabel
                        lesgevers={gesorteerdeLesgevers(groep.groep_id)}
                        groep={groep}
                        onSubmit={checkCreatedLesgevers}
                      />
                    </Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          </Box>
        ))}
      </SimpleGrid>
    </Center>
  );
}
