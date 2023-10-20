export default function LesgeverTable({ lesgevers }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Naam</th>
          <th>Groep</th>
          {/* Add more table headers as needed */}
        </tr>
      </thead>
      <tbody>
        {lesgevers.map((lesgever) => (
          <tr key={lesgever.id}>
            <td>{lesgever.naam}</td>
            <td>{lesgever.groep}</td>
            {/* Add more table data as needed */}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
