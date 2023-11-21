import { useState } from "react";
import { HamburgerIcon } from "@chakra-ui/icons";
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  IconButton,
  ListItem,
  UnorderedList,
  Box,
} from "@chakra-ui/react";
import SidebarLink from "./SidebarLink";

export default function Sidebar() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toonSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const lesgevers = [
    { link: "lijst", text: "Alle lesgevers" },
    { link: "toevoegen", text: "Lesgever toevoegen" },
    { link: "zoeken", text: "Lesgever zoeken" },
  ];

  const groepen = [
    { groep_id: 1, groep_naam: "Eendjes" },
    { groep_id: 2, groep_naam: "Pinguïns" },
    { groep_id: 3, groep_naam: "Waterschildpadden" },
    { groep_id: 4, groep_naam: "Otters" },
    { groep_id: 5, groep_naam: "Walrussen" },
    { groep_id: 6, groep_naam: "Orka's" },
    { groep_id: 7, groep_naam: "Dolfijnen" },
    { groep_id: 8, groep_naam: "Losse lesgevers" },
    { groep_id: 9, groep_naam: "Redders" },
  ];

  return (
    <>
      <IconButton
        onClick={toonSidebar}
        variant={"ghost"}
        size={"lg"}
        cursor={"pointer"}
        icon={<HamburgerIcon color="AU.500" />}
      />
      <Drawer
        placement="left"
        onClose={toonSidebar}
        isOpen={isSidebarOpen}
        size="xs"
      >
        <DrawerOverlay />
        <DrawerContent color="black">
          <DrawerCloseButton />
          <DrawerHeader borderBottomWidth="2px" borderBottomColor="AU.500">
            Menu
          </DrawerHeader>
          <DrawerBody>
            <UnorderedList listStyleType="none" pl={0}>
              <ListItem mb={1}>
                <SidebarLink to="/">Home</SidebarLink>
              </ListItem>
              <ListItem mb={1}>
                <SidebarLink to="/over">Over</SidebarLink>
              </ListItem>
              <Box>
                <SidebarLink to="/lesgevers">Lesgevers</SidebarLink>
                <UnorderedList pl={4} listStyleType="none">
                  {lesgevers.map((lesgever) => (
                    <ListItem key={lesgever.link} mb={1}>
                      <SidebarLink to={`/lesgevers/${lesgever.link}`}>
                        {lesgever.text}
                      </SidebarLink>
                    </ListItem>
                  ))}
                </UnorderedList>
              </Box>
              <Box>
                <SidebarLink to="/groepen">Groepen</SidebarLink>
                <UnorderedList pl={4} listStyleType="none">
                  {groepen.map((groep) => (
                    <ListItem key={groep.groep_id} mb={1}>
                      <SidebarLink to={`/groepen/${groep.groep_id}`}>
                        {groep.groep_naam}
                      </SidebarLink>
                    </ListItem>
                  ))}
                </UnorderedList>
              </Box>
              <ListItem mb={1}>
                <SidebarLink to="/lesvoorbereidingen">
                  Lesvoorbereidingen
                </SidebarLink>
              </ListItem>
            </UnorderedList>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
}
