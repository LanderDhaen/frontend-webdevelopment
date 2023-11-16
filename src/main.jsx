import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./components/Root";
import Home from "./components/Home";
import Over from "./components/over/over";
import NotFound from "./components/NotFound";
import LesgeversPage from "./pages/lesgevers/LesgeverPage";
import ToevoegenOfAanpassenLesgever from "./pages/lesgevers/ToevoegenOfAanpassenLesgever";
import LesgeverDetail from "./pages/lesgevers/LesgeverDetail";
import GroepenPage from "./pages/groepen/GroepPage";
import GroepDetail from "./pages/groepen/GroepDetail";
import LesvoorbereidingenPage from "./pages/lesvoorbereidingen/LesvoorbereidingPage";
import LesvoorbereidingenDetail from "./pages/lesvoorbereidingen/LesvoorbereidingenDetail";
import LesvoorbereidingDetail from "./pages/lesvoorbereidingen/LesvoorbereidingDetail";
import LesgeverZoek from "./pages/lesgevers/LesgeverZoek";
import LesgeverLijst from "./pages/lesgevers/LesgeverLijst";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "/", element: <Home /> },
      { path: "over", element: <Over /> },
      {
        path: "lesgevers",
        children: [
          { index: true, element: <LesgeversPage /> },
          { path: "lijst", element: <LesgeverLijst /> },
          { path: ":id", element: <LesgeverDetail /> },
          { path: "toevoegen", element: <ToevoegenOfAanpassenLesgever /> },
          {
            path: "aanpassen/:naam",
            element: <ToevoegenOfAanpassenLesgever />,
          },
          { path: "zoeken", element: <LesgeverZoek /> },
        ],
      },
      {
        path: "groepen",
        children: [
          { index: true, element: <GroepenPage /> },
          { path: ":groep_naam", element: <GroepDetail /> },
        ],
      },
      {
        path: "lesvoorbereidingen",
        children: [
          { index: true, element: <LesvoorbereidingenPage /> },
          { path: ":groep_naam", element: <LesvoorbereidingenDetail /> },
          {
            path: ":groep_naam/:lesvoorbereiding_id",
            element: <LesvoorbereidingDetail />,
          },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
