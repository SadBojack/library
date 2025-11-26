import { useAuth0 } from "@auth0/auth0-react";

export const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();

  return (
    <a
      type="button"
      className="btn main-color text-white"
      onClick={() =>
        loginWithRedirect({
          appState: {
            returnTo: location.pathname,
          },
        })
      }
    >
      Log In
    </a>
  );
};
