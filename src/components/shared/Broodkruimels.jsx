import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "@chakra-ui/icons";

export default function Broodkruimels({ broodkruimels }) {
  return (
    <Breadcrumb spacing="8px" separator={<ChevronRightIcon color="AU.500" />}>
      <BreadcrumbItem>
        <BreadcrumbLink
          as={Link}
          to="/"
          textDecoration="none"
          _hover={{ color: "AU.500" }}
        >
          Home
        </BreadcrumbLink>
      </BreadcrumbItem>
      {broodkruimels.map((broodkruimel, index) => (
        <BreadcrumbItem key={index}>
          <BreadcrumbLink
            as={Link}
            to={`/${broodkruimel.link}`}
            textDecoration="none"
            _hover={{ color: "AU.500" }}
          >
            {broodkruimel.label}
          </BreadcrumbLink>
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  );
}
