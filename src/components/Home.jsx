import { Link } from "react-router-dom";

export default function Home() {
  return (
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
}
