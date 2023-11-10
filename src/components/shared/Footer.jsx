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

export default function Footer() {
  const [toonDropdown, setToonDropdown] = useState(false);

  const handleToonDropdown = () => {
    setToonDropdown(!toonDropdown);
  };

  return (
    <Box className="banner" p="2" boxShadow="md" backgroundColor="#08b8a9">
      <Flex width="100%" align="center">
        {/* Logo */}
        <Box className="banner-logo" mr="10">
          <Image src="https://via.placeholder.com/50" alt="Logo" />
        </Box>

        <Spacer />

        {/* Right Side - Account Placeholder */}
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
