import { useContext, useState } from "react";
import { useCallback } from "react";
import LesgeverForm from "../../components/lesgever/LesgeverForm";
import LesgeverTable from "../../components/lesgever/LesgeverTable";
import LesgeverZoek from "../../components/lesgever/LesgeverZoek";
import LesgeverZoekbalk from "../../components/lesgever/LesgeverZoekbalk";
import useSWR from "swr";
import { getAll, deleteById } from "../../api";
import AsyncData from "../../components/AsyncData";

export default function LesgeverPage() {
  const [toonForm, setToonForm] = useState(false);
  const [toonTabel, setToonTabel] = useState(false);
  const [toonZoek, setToonZoek] = useState(false);
  const [toonZoekbalk, setToonZoekbalk] = useState(false);

  const {
    data: lesgevers = [],
    isLoading,
    error,
  } = useSWR("lesgevers", getAll);

  const saveLesgever = useCallback((l) => {
    //  const id = TBD afhankelijk van de database
    const newLesgever = {
      naam: l.naam,
      ...l,
    };
    setLesgevers((lesgevers) => lesgevers.concat(newLesgever));
  }, []);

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
        style={{ marginRight: "10px" }}
      >
        {toonTabel ? "Terug" : "Geef alle lesgevers weer"}
      </button>
      <button
        onClick={handleToonForm}
        disabled={toonTabel || toonZoek || toonZoekbalk}
        style={{ marginRight: "10px" }}
      >
        {toonForm ? "Terug" : "Voeg een lesgever toe"}
      </button>
      <button
        onClick={handleToonZoek}
        disabled={toonForm || toonTabel || toonZoekbalk}
        style={{ marginRight: "10px" }}
      >
        {toonZoek ? "Terug" : "Zoek een lesgever"}
      </button>
      <button
        onClick={handleToonZoekbalk}
        disabled={toonForm || toonTabel || toonZoek}
        style={{ marginRight: "10px" }}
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
        <LesgeverZoek lesgevers={lesgevers} />
      ) : null}
    </div>
  );
}
