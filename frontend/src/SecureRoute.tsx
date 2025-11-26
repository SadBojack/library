import { useAuth0, withAuthenticationRequired } from "@auth0/auth0-react";
import { SpinnerLoading } from "./layouts/Utils/SpinnerLoading";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

export const SecureRoute = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
  const location = useLocation();

  if (isLoading) {
    return <SpinnerLoading />;
  }

  if (!isAuthenticated) {
    // 1. Immediately initiate the login redirect.
    // 2. We use useEffect to ensure this only runs once and capture the path.
    // 3. The Auth0 SDK handles redirecting the user to the universal login.
    // 4. Critically, we pass the current path as 'returnTo' so Auth0 knows where to send them back after login.
    useEffect(() => {
      loginWithRedirect({
        appState: { returnTo: location.pathname },
      });
    }, [loginWithRedirect, location.pathname]);

    // Display a loading state while the redirection is taking place.
    // This prevents rendering the protected content while we wait for Auth0.
    return <SpinnerLoading />;
  }

  // If isAuthenticated is true, render the child routes
  return <Outlet />;
};
