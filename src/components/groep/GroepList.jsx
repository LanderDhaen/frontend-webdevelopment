import { useState } from "react";
import { GROEP_DATA } from "../../api/mock_data";

export default function GroepList() {
  const [groepen, setGroepen] = useState(GROEP_DATA);
}
