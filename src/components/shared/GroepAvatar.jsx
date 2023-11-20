import { Avatar, AvatarBadge } from "@chakra-ui/react";
import Eendje from "../../assets/images/dieren/Eendje.png";
import Pinguïn from "../../assets/images/dieren/Pinguïn.png";
import Waterschildpad from "../../assets/images/dieren/Waterschildpad.png";
import Otter from "../../assets/images/dieren/Otter.png";
import Walrus from "../../assets/images/dieren/Walrus.png";
import Orka from "../../assets/images/dieren/Orka.png";
import Dolfijn from "../../assets/images/dieren/Dolfijn.png";
import Logo from "../../assets/images/Logo.png";

export default function GroepAvatar({ id }) {
  const avatarsMap = {
    1: { src: Eendje, alt: "Eendje", color: "yellow.200" },
    2: { src: Pinguïn, alt: "Pinguïn", color: "red.500" },
    3: { src: Waterschildpad, alt: "Waterschildpad", color: "orange.200" },
    4: { src: Otter, alt: "Otter", color: "green.500" },
    5: { src: Walrus, alt: "Walrus", color: "pink.300" },
    6: { src: Orka, alt: "Orka", color: "black" },
    7: { src: Dolfijn, alt: "Dolfijn", color: "blue.400" },
    8: { src: Logo, alt: "Logo", color: "AU.500" },
    9: { src: Logo, alt: "Logo", color: "AU.500" },
  };

  const avatar = avatarsMap[parseInt(id)] || avatarsMap[8];

  return (
    <Avatar src={avatar.src} alt={avatar.alt} mr={2}>
      <AvatarBadge bg={avatar.color} boxSize="1em" />
    </Avatar>
  );
}
