import { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Image,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Spacer,
  MenuGroup,
  MenuDivider,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FaUserCircle, FaChevronDown } from "react-icons/fa";
import Logo from "../../assets/images/Logo.png";
import Sidebar from "./Sidebar";
import { useAuth } from "../../contexts/Auth.context";
import { getByID } from "../../api";
import useSWR from "swr";
import HasRoles from "../HasRoles";

export default function Header() {
  const [toonDropdown, setToonDropdown] = useState(false);

  const { isAuthed, id } = useAuth();

  const handleToonDropdown = () => {
    setToonDropdown(!toonDropdown);
  };

  const { data: lesgever } = useSWR(id ? ["lesgevers", id] : null, getByID);

  if (!isAuthed) return null;

  return (
    <Box className="banner" p="2" boxShadow="md" mb={2}>
      <Flex alignItems="center" justifyContent="space-between">
        <Sidebar />
        <Box className="banner-logo" mr="10">
          <Image boxSize="50px" objectFit="contain" src={Logo} alt="Logo" />
        </Box>
        <Spacer />
        <Menu
          isOpen={toonDropdown}
          onClose={() => setToonDropdown(false)}
          placement="bottom-end"
        >
          <MenuButton
            as={Flex}
            className={`banner-account ${toonDropdown ? "active" : ""}`}
            align="center"
            cursor="pointer"
            position="relative"
            onClick={handleToonDropdown}
          >
            <Flex align="center">
              <FaUserCircle size={30} />
              <Text ml="2" mr="2" mt="3.5">
                {lesgever ? lesgever.lesgever_naam : "Gebruikersnaam"}
              </Text>
              <FaChevronDown />
            </Flex>
          </MenuButton>
          <MenuList width="max-content">
            <MenuGroup>
              <MenuItem as={Link} to="/mymu">
                Mijn account
              </MenuItem>
              <HasRoles roles={["admin"]}>
                <MenuItem as={Link} to="/agenda">
                  Mijn agenda
                </MenuItem>
              </HasRoles>
            </MenuGroup>
            <MenuDivider />
            <HasRoles roles={["user"]}>
              <MenuItem>
                <Link to="/logout">Uitloggen</Link>
              </MenuItem>
            </HasRoles>
          </MenuList>
        </Menu>
      </Flex>
    </Box>
  );
}
