import { useState } from "react";
import Lesgever from "./Lesgever";

export default function LesgeverTable({ lesgevers }) {
  const [selectedLesgever, setSelectedLesgever] = useState(null);

  const handleRowClick = (lesgever) => {
    setSelectedLesgever(lesgever);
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
              onClick={() => handleRowClick(lesgever)}
              className={selectedLesgever === lesgever ? "selected" : ""}
            >
              <td>{lesgever.lesgever_naam}</td>
              <td>{lesgever.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <div>{selectedLesgever && <Lesgever lesgever={selectedLesgever} />}</div>
    </div>
  );
}
