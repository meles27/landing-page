import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "../layouts/root-layout";
import { SiteLayout } from "../layouts/site-layout";
import HomePage from "../pages/site/home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      /**
       * site routes
       */
      {
        path: "/",
        element: <SiteLayout />,
        children: [
          {
            path: "",
            element: <HomePage />,
          },
        ],
      },
    ],
  },
]);

export default router;
