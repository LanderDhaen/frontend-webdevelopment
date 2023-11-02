import React, { useState, useEffect } from "react";

export default function LesgeverZoekbalk({ lesgevers, onSearch }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const filteredLesgevers = lesgevers.filter((lesgever) =>
      lesgever.lesgever_naam.toLowerCase().includes(text.toLowerCase())
    );
    onSearch(filteredLesgevers);
  }, [text, lesgevers, onSearch]);

  return (
    <>
      <h1>Zoek een lesgever</h1>
      <div className="input-group mb-3 w-50">
        <input
          type="search"
          id="search"
          className="form-control rounded"
          placeholder="Zoek een lesgever op naam"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </>
  );
}
