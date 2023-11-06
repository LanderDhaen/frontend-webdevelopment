import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  Home,
  Over,
  Lesgevers,
  Groepen,
  Lesvoorbereidingen,
  NotFound,
} from "./pages.jsx";
import Root from "./Root.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "/", element: <Home /> },
      { path: "over", element: <Over /> },
      { path: "lesgevers", element: <Lesgevers /> },
      { path: "groepen", element: <Groepen /> },
      { path: "lesvoorbereidingen", element: <Lesvoorbereidingen /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
