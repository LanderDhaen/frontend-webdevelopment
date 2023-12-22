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
import PrivateRoute from "./components/PrivateRoute";
import AccountPage from "./pages/account/AccountPage";
import AgendaPage from "./pages/account/AgendaPage";
import Logout from "./pages/Logout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/logout", element: <Logout /> },
      { path: "over", element: <Over /> },
      {
        path: "lesgevers",
        element: <PrivateRoute roles={["admin"]} />,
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
        element: <PrivateRoute roles={["admin"]} />,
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
        element: <PrivateRoute roles={["user"]} />,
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
        element: <PrivateRoute roles={["admin"]} />,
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
      {
        path: "mymu",
        element: <PrivateRoute roles={["user"]} />,
        children: [{ index: true, element: <AccountPage /> }],
      },
      {
        path: "agenda",
        element: <PrivateRoute roles={["admin"]} />,
        children: [{ index: true, element: <AgendaPage /> }],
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
