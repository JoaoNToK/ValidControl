import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { Products } from "./components/Products";
import { Donations } from "./components/Donations";
import { Stores } from "./components/Stores";
import { Analytics } from "./components/Analytics";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "products", Component: Products },
      { path: "donations", Component: Donations },
      { path: "stores", Component: Stores },
      { path: "analytics", Component: Analytics },
    ],
  },
]);
