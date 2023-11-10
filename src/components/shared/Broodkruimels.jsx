import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRightIcon } from "@chakra-ui/icons";

export default function Broodkruimels() {
  const location = useLocation();
  const pathSegments = location.pathname
    .split("/")
    .filter((segment) => segment !== "");

  return (
    <Breadcrumb spacing="8px" separator={<ChevronRightIcon color="gray.500" />}>
      <BreadcrumbItem>
        <BreadcrumbLink as={Link} to="/">
          Home
        </BreadcrumbLink>
      </BreadcrumbItem>
      {pathSegments.map((segment, index) => (
        <BreadcrumbItem
          key={index}
          isCurrentPage={index === pathSegments.length - 1}
        >
          {index < pathSegments.length - 1 ? (
            <BreadcrumbLink as={Link} to={`/${segment.toLowerCase()}`}>
              {segment.charAt(0).toUpperCase() + segment.slice(1)}
            </BreadcrumbLink>
          ) : (
            <BreadcrumbLink
              fontWeight={index === pathSegments.length - 1 ? "bold" : "normal"}
            >
              {segment.charAt(0).toUpperCase() + segment.slice(1)}
            </BreadcrumbLink>
          )}
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  );
}
