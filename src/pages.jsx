import GroepPage from "./components/groep/GroepPage";
import { Link, useLocation } from "react-router-dom";
import LesgeverPage from "./components/lesgever/LesgeverPage";
import LesvoorbereidingPage from "./components/lesvoorbereiding/LesvoorbereidingPage";

export const Home = () => (
  <div>
    <p>Welkom op het lesgeverplatform van Aqua United</p>
    <ul style={{ listStyle: "none" }}>
      <li>
        <Link to="/over">Over</Link>
      </li>
      <li>
        <Link to="/lesgevers">Lesgevers</Link>
      </li>
      <li>
        <Link to="/groepen">Groepen</Link>
      </li>
      <li>
        <Link to="/lesvoorbereidingen">Lesvoorbereidingen</Link>
      </li>
    </ul>
  </div>
);

export const Over = () => (
  <div>
    <h1>Over</h1>
    <p>Dit platform is gemaakt door Lander Dhaen</p>
  </div>
);

export const Lesgevers = () => (
  <div>
    <LesgeverPage />
  </div>
);

export const Groepen = () => (
  <div>
    <GroepPage />
  </div>
);

export const Lesvoorbereidingen = () => (
  <div>
    <LesvoorbereidingPage />
  </div>
);

export const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div>
      <h1>Pagina niet gevonden</h1>
      <p>Er is geen pagina op deze url: {pathname}, probeer iets anders.</p>
    </div>
  );
};
