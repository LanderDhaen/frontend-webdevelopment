import { useState } from "react";
import Lesgever from "./Lesgever";

export default function LesgeverTable({ groep, lesgevers }) {
  const [gekozenLesgever, setGekozenLesgever] = useState(null);

  const handleGekozenLesgever = (gekozenLesgever) => {
    setGekozenLesgever(gekozenLesgever);
  };

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Naam</th>
            <th>Type Lesgever</th>
          </tr>
        </thead>
        <tbody>
          {lesgevers.map((lesgever) => (
            <tr
              key={lesgever.lesgever_id}
              onClick={() => handleGekozenLesgever(lesgever)}
              className={gekozenLesgever === lesgever ? "selected" : ""}
            >
              <td>{lesgever.lesgever_naam}</td>
              <td>{lesgever.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <div>{gekozenLesgever && <Lesgever lesgever={gekozenLesgever} />}</div>
    </div>
  );
}
