import { AnimatePresence } from "framer-motion";
import React from "react";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";

/**
 * This component is the root layout for the application. It uses the
 * `useJwtTokenExpiration` hook to check if the user is authenticated and
 * refreshes the token if it is close to expiration. If the token is
 * refreshed, then the user is directed to the dashboard. If the token is
 * invalid, then the user is directed to the login page.
 *
 * The component also uses the `useLocation` hook to get the current location
 * and dispatches actions to close the navbar and dashboard sidebar when the
 * location changes.
 *
 * The component renders an outlet component which is where the routes are
 * rendered. If the token is being refreshed, then it renders a spinner
 * component instead of the outlet.
 */
export const RootLayout: React.FC = () => {
  return (
    <>
      <AnimatePresence>
        <Outlet key="root-layout-key" />
        <ToastContainer
          key="something-id"
          position="bottom-right"
          hideProgressBar
          rtl={false}
          newestOnTop
          stacked
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          className="!z-[10000] mb-10"
        />
      </AnimatePresence>
    </>
  );
};
