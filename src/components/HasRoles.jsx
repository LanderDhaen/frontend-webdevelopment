import { useAuth } from "../contexts/Auth.context";

export default function HasRoles({ roles, children }) {
  const { checkRoles } = useAuth();

  if (checkRoles(roles)) {
    return children;
  }

  return null;
}
