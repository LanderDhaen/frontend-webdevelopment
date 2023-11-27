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
import LesvoorbereidingDetail from "./pages/lesvoorbereidingen/LesvoorbereidingDetail";
import LesgeverZoek from "./pages/lesgevers/LesgeverZoek";
import LesgeverLijst from "./pages/lesgevers/LesgeverLijst";
import GroepLesgeverLijst from "./pages/groepen/GroepLesgeversLijst";
import GroepLesvoorbereidingen from "./pages/groepen/GroepLesvoorbereidingen";
import Login from "./pages/Login";
import LesgeverschemaPage from "./pages/lesgeverschemas/LesgeverschemaPage";
import LesgeverschemaDetail from "./pages/lesgeverschemas/LesgeverschemaDetail";
import ToevoegenOfAanpassenSchema from "./pages/lesgeverschemas/ToevoegenOfAanpassenSchema";
import { AuthProvider } from "./contexts/Auth.context";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "over", element: <Over /> },
      {
        path: "lesgevers",
        children: [
          { index: true, element: <LesgeversPage /> },
          { path: "lijst", element: <LesgeverLijst /> },
          { path: ":id", element: <LesgeverDetail /> },
          { path: "toevoegen", element: <ToevoegenOfAanpassenLesgever /> },
          {
            path: "aanpassen/:id",
            element: <ToevoegenOfAanpassenLesgever />,
          },
          { path: "zoeken", element: <LesgeverZoek /> },
        ],
      },
      {
        path: "groepen",
        children: [
          { index: true, element: <GroepenPage /> },
          {
            path: ":id",
            children: [
              { index: true, element: <GroepDetail /> },
              {
                path: "lesgevers",
                element: <GroepLesgeverLijst />,
              },
              {
                path: "lesvoorbereidingen",
                element: <GroepLesvoorbereidingen />,
              },
            ],
          },
        ],
      },
      {
        path: "lesvoorbereidingen",
        children: [
          { index: true, element: <LesvoorbereidingenPage /> },
          {
            path: ":id",
            element: <LesvoorbereidingDetail />,
          },
        ],
      },
      {
        path: "lesgeverschemas",
        children: [
          { index: true, element: <LesgeverschemaPage /> },
          {
            path: ":id",
            element: <LesgeverschemaDetail />,
          },
          {
            path: "aanmaken",
            element: <ToevoegenOfAanpassenSchema />,
          },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
