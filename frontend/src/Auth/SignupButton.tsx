import { useAuth0 } from "@auth0/auth0-react";

export const SignupButton = () => {
  const { loginWithRedirect } = useAuth0();

  const handleSignUp = () => {
    loginWithRedirect({
      authorizationParams: {
        screen_hint: "signup",
      },
    });
  };

  return (
    <div>
      <button className="btn btn-primary" onClick={() => handleSignUp()}>
        Sign up
      </button>
    </div>
  );
};
