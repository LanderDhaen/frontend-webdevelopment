import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/Auth.context";

export default function PrivateRoute({ roles }) {
  const { ready, isAuthed, checkRoles } = useAuth();

  if (!ready) {
    return (
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h1>Loading...</h1>
            <p>
              Please wait while we are checking your credentials and loading the
              application.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const hasRole = checkRoles(roles);

  if (isAuthed && hasRole) {
    return <Outlet />;
  }

  if (isAuthed && !hasRole) {
    return <Navigate replace to={"/"} />;
  }

  return <Navigate replace to={"/login"} />;
}
