import { useLocation } from "react-router";

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <div>
      <h1>Pagina niet gevonden</h1>
      <p>Er is geen pagina op deze url: {pathname}, probeer iets anders.</p>
    </div>
  );
}
