import { StarIcon } from "@chakra-ui/icons";
import { Tag, TagLabel, TagRightIcon } from "@chakra-ui/react";

export default function Aanwezigheidsbadge({ aanwezigheidspercentage }) {
  let badgeColor = "";
  let badgeText = "";
  let badgeIcon = "";

  if (aanwezigheidspercentage > 90) {
    badgeColor = "AU";
    badgeText = "Zeer aanwezig";
    badgeIcon = <StarIcon />;
  }

  return (
    <Tag colorScheme={badgeColor} variant="solid">
      <TagLabel>{badgeText}</TagLabel>
      <TagRightIcon>{badgeIcon}</TagRightIcon>
    </Tag>
  );
}
