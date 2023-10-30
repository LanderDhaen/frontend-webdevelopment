export default function LesgeverTable({ lesgevers }) {
  console.log(lesgevers);

  return (
    <table>
      <thead>
        <tr>
          <th>Naam</th>
          <th>Type Lesgever</th>
        </tr>
      </thead>
      <tbody>
        {lesgevers.map((lesgever) => (
          <tr key={lesgever.lesgever_id}>
            <td>{lesgever.lesgever_naam}</td>
            <td>{lesgever.type}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
