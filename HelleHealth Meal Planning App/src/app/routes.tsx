import { createBrowserRouter } from "react-router";
import { Layout } from "./Layout";
import { ChatScreen } from "./screens/ChatScreen";
import { PlanScreen } from "./screens/PlanScreen";
import { ShoppingListScreen } from "./screens/ShoppingListScreen";
import { RetailerScreen } from "./screens/RetailerScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: ChatScreen },
      { path: "plan", Component: PlanScreen },
      { path: "shopping", Component: ShoppingListScreen },
    ],
  },
  {
    path: "/export",
    Component: RetailerScreen
  }
]);
