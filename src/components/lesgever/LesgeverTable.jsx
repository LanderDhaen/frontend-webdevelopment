export default function LesgeverTable({ lesgevers }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Naam</th>
          <th>Groep</th>
        </tr>
      </thead>
      <tbody>
        {lesgevers.map((lesgever) => (
          <tr key={lesgever.id}>
            <td>{lesgever.naam}</td>
            <td>{lesgever.groep}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
