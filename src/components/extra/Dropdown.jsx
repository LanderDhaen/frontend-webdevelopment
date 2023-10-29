import { useCallback } from "react";

export default function Dropdown({ opties, header, onSelect }) {
  const handleOnSelect = (event) => {
    onSelect(event.target.value);
  };

  return (
    <div className="container mt-4">
      <h1>{header}</h1>
      <select onChange={handleOnSelect}>
        <option value="">Maak een keuze</option>
        {opties.map((optie) => (
          <option key={optie.id} value={optie.id}>
            {optie.naam}
          </option>
        ))}
      </select>
    </div>
  );
}
