export default function Dropdown({ opties, header, onSelect }) {
  const handleOnSelect = (optie) => {
    onSelect(optie.id);
  };

  return (
    <div className="container mt-4">
      <h1>{header}</h1>
      <div className="options">
        {opties.map((optie) => (
          <button
            key={optie.id}
            className="option-button"
            onClick={() => handleOnSelect(optie)}
            style={{ marginRight: "10px" }}
          >
            {optie.naam}
          </button>
        ))}
      </div>
    </div>
  );
}
