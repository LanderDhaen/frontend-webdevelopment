import React, { useState } from "react";

export default function MenuButton({ onToggle }) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(!open);
    onToggle(!open);
  };

  return (
    <div className="menu-button">
      <button onClick={handleOpen}>Menu</button>
    </div>
  );
}
