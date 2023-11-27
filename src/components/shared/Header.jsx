import { useState } from "react";
import {
  Box,
  Flex,
  Image,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Link,
  Spacer,
  MenuGroup,
  MenuDivider,
} from "@chakra-ui/react";
import { FaUserCircle, FaChevronDown } from "react-icons/fa";
import Logo from "../../assets/images/Logo.png";
import Sidebar from "./Sidebar";
import { useAuth } from "../../contexts/Auth.context";

export default function Header() {
  const [toonDropdown, setToonDropdown] = useState(false);

  const { isAuthed } = useAuth();

  const handleToonDropdown = () => {
    setToonDropdown(!toonDropdown);
  };

  //  if (!isAuthed) return null;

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
                Gebruikersnaam
              </Text>
              <FaChevronDown />
            </Flex>
          </MenuButton>
          <MenuList width="max-content">
            <MenuGroup>
              <MenuItem>
                <Link to="/lesgevers">Mijn account</Link>
              </MenuItem>
              <MenuItem>
                <Link to="/lesgevers">Mijn agenda</Link>
              </MenuItem>
            </MenuGroup>
            <MenuDivider />
            <MenuItem>
              <Link to="/lesgevers">Uitloggen</Link>
            </MenuItem>
          </MenuList>
        </Menu>
      </Flex>
    </Box>
  );
}
