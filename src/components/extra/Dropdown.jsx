import React from "react";

export default function Dropdown({ opties, header }) {
  return (
    <div className="container mt-4">
      <h1>{header}</h1>

      <div className="dropdown">
        <button
          className="btn btn-primary dropdown-toggle"
          type="button"
          id="dropdownMenuButton"
          data-bs-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
        >
          Maak een keuze
          <br />
        </button>
        <div className="dropdown-menu" aria-labelledby="dropdownMenuButton">
          {opties.map((optie, index) => (
            <a className="dropdown-item" key={index} href="#">
              {optie.naam} &nbsp;
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
