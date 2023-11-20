import { StarIcon } from "@chakra-ui/icons";
import { Tag, TagLabel, TagRightIcon } from "@chakra-ui/react";

export default function Aanwezigheidsbadge({ aanwezigheidspercentage }) {
  let badgeColor = "";
  let badgeText = "";
  let badgeIcon = "";

  if (aanwezigheidspercentage > 90) {
    badgeColor = "AU";
    badgeText = "Veel aanwezig";
    badgeIcon = <StarIcon />;
  }

  return (
    <Tag colorScheme={badgeColor} variant="solid" ml={2}>
      <TagLabel>{badgeText}</TagLabel>
      <TagRightIcon>{badgeIcon}</TagRightIcon>
    </Tag>
  );
}
