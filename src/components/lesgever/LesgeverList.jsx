import { useContext, useState } from "react";
import { LESGEVER_DATA, GROEP_DATA } from "../../api/mock_data";
import { useCallback } from "react";
import Lesgever from "./Lesgever";
import LesgeverForm from "./LesgeverForm";
import LesgeverTable from "./LesgeverTable";
import LesgeverZoekbalk from "./LesgeverZoekbalk";
import useSWR from "swr";
import { getAll } from "../../api";
import AsyncData from "../AsyncData";
import Dropdown from "../extra/Dropdown";

export default function LesgeverList() {
  // const [lesgevers, setLesgevers] = useState(LESGEVER_DATA);
  const [groepen, setGroepen] = useState(GROEP_DATA);
  const [gekozenLesgever, setGekozenLesgever] = useState(null);
  const [gekozenGroep, setGekozenGroep] = useState(null);
  const [toonForm, setToonForm] = useState(false);
  const [toonTabel, setToonTabel] = useState(false);
  const [toonZoek, setToonZoek] = useState(false);
  const [toonZoekbalk, setToonZoekbalk] = useState(false);

  const {
    data: lesgevers = [],
    isLoading,
    error,
  } = useSWR("lesgevers", getAll);

  const handleGekozenGroep = useCallback(
    (event) => {
      setGekozenGroep(
        groepen.find((g) => g.id === parseInt(event.target.value))
      );
    },
    [groepen]
  );

  const handleGekozenLesgever = useCallback(
    (event) => {
      setGekozenLesgever(
        lesgevers.find((l) => l.id === parseInt(event.target.value))
      );
    },
    [lesgevers]
  );

  const saveLesgever = useCallback((l) => {
    //  const id = TBD afhankelijk van de database
    const newLesgever = {
      naam: l.naam,
      ...l,
    };
    setLesgevers((lesgevers) => lesgevers.concat(newLesgever));
  }, []);

  const gefilterdeLesgevers = gekozenGroep
    ? lesgevers.filter((lesgever) => lesgever.groep === gekozenGroep.naam)
    : [];

  const handleToonTabel = () => {
    setToonTabel(!toonTabel);
  };

  const handleToonForm = () => {
    setToonForm(!toonForm);
  };

  const handleToonZoek = () => {
    setToonZoek(!toonZoek);
  };

  const handleToonZoekbalk = () => {
    setToonZoekbalk(!toonZoekbalk);
  };

  const createLesgever = useCallback(
    (
      naam,
      geboortedatum,
      type,
      aanwezigheidspercentage,
      diploma,
      imageURL,
      email,
      GSM,
      groep_id
    ) => {
      const newLesgevers = [
        {
          naam,
          geboortedatum: new Date(geboortedatum),
          type,
          aanwezigheidspercentage,
          diploma,
          imageURL,
          email,
          GSM,
          groep_id,
        },
        ...transactions,
      ];
      // 👇 5
      // setLesgevers(newLesgevers);
    },
    [lesgevers]
  );

  const handleSearch = (filterLesgevers) => {
    setLesgevers(filterLesgevers);
  };

  return (
    <div>
      <div>
        <h1>Lesgevers Aqua United</h1>
        <br />
      </div>
      <button
        onClick={handleToonTabel}
        disabled={toonForm || toonZoek || toonZoekbalk}
      >
        {toonTabel ? "Terug" : "Geef alle lesgevers weer"}
      </button>
      <button
        onClick={handleToonForm}
        disabled={toonTabel || toonZoek || toonZoekbalk}
      >
        {toonForm ? "Terug" : "Voeg een lesgever toe"}
      </button>
      <button
        onClick={handleToonZoek}
        disabled={toonForm || toonTabel || toonZoekbalk}
      >
        {toonZoek ? "Terug" : "Zoek een lesgever"}
      </button>
      <button
        onClick={handleToonZoekbalk}
        disabled={toonForm || toonTabel || toonZoek}
      >
        {toonZoekbalk ? "Terug" : "Zoek een lesgever (balk)"}
      </button>
      {toonTabel ? (
        <AsyncData loading={isLoading} error={error}>
          <LesgeverTable lesgevers={lesgevers} />
        </AsyncData>
      ) : toonForm ? (
        <LesgeverForm saveLesgever={saveLesgever} />
      ) : toonZoekbalk ? (
        <LesgeverZoekbalk lesgevers={lesgevers} onSearch={handleSearch} />
      ) : toonZoek ? (
        <Dropdown opties={groepen} header="Groepen" />
      ) : null}
    </div>
  );
}
