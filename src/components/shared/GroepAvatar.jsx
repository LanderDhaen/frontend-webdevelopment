import { Avatar, AvatarBadge } from "@chakra-ui/react";
import dierenMap from "./DierenMap";

export default function GroepAvatar({ id }) {
  const dier = dierenMap[parseInt(id)] || dierenMap[8];

  return (
    <Avatar src={dier.src} alt={dier.alt} mr={2}>
      <AvatarBadge bg={dier.color} boxSize="1em" />
    </Avatar>
  );
}
