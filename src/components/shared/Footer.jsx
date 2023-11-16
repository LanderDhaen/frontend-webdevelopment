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
import { FaUserCircle, FaChevronUp } from "react-icons/fa";
import logo from "../../assets/images/Logo.png";

export default function Footer() {
  const [toonDropdown, setToonDropdown] = useState(false);

  const handleToonDropdown = () => {
    setToonDropdown(!toonDropdown);
  };

  return (
    <Box className="banner" p="2" boxShadow="md" backgroundColor="AU.500">
      <Flex alignItems="center" justifyContent="space-between">
        <Box className="banner-logo" mr="10">
          <Image boxSize="50px" objectFit="contain" src={logo} alt="Logo" />
        </Box>
        <Spacer />
        <Menu
          isOpen={toonDropdown}
          onClose={() => setToonDropdown(false)}
          placement="top-end"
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
              <FaChevronUp />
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
