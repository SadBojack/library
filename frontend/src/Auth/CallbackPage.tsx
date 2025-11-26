import { useAuth0 } from "@auth0/auth0-react";
import { SpinnerLoading } from "../layouts/Utils/SpinnerLoading";

export const CallbackPage = () => {
  const { isLoading } = useAuth0();

  if (isLoading) {
    return <SpinnerLoading />;
  }

  return <div>Redirecting...</div>;
};
