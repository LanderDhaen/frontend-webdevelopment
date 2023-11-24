import { StarIcon } from "@chakra-ui/icons";
import { Tag, TagLabel, TagRightIcon } from "@chakra-ui/react";

export default function Aanwezigheidsbadge({ aanwezigheidspercentage, color }) {
  if (aanwezigheidspercentage > 90) {
    return (
      <Tag colorScheme={color} variant="solid" ml={2}>
        <TagLabel>Veel aanwezig</TagLabel>
        <TagRightIcon>
          <StarIcon />;
        </TagRightIcon>
      </Tag>
    );
  }
}
