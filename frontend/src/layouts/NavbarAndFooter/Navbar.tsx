import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { LoginButton } from "../../Auth/LoginButton";
import { SpinnerLoading } from "../Utils/SpinnerLoading";
import { LogoutButton } from "../../Auth/LogoutButton";

export const Navbar = () => {
  const [roles, setRoles] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, getIdTokenClaims } = useAuth0();

  // useEffect(() => {
  //   const fetchRoles = async () => {
  //     const claims = await getIdTokenClaims();
  //     const fetchedRoles =
  //       claims?.["https://luv2code-react-library.com/roles"] || [];
  //     setRoles(fetchedRoles);
  //     setLoading(false);
  //   };

  //   fetchRoles();
  // }, [isAuthenticated, getIdTokenClaims]);

  // if (loading) {
  //   return <SpinnerLoading />;
  // }

  // To get the Bearer token, use getAccessTokenSilently() from auth0. It's an async/await process
  // useEffect(() => {
  //   const fetchToken = async () => {
  //     if (isAuthenticated) {
  //       try {
  //         const accessToken = await getAccessTokenSilently();
  //         console.log("Your access token is:", accessToken);
  //       } catch (e) {
  //         console.error("Error getting access token:", e);
  //       }
  //     }
  //   };
  //   fetchToken();
  // }, [isAuthenticated, getAccessTokenSilently]);

  console.log("isAuthenticated: ", isAuthenticated);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark main-color py-3">
      <div className="container-fluid">
        <span className="navbar-brand">Luv 2 Read</span>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle Navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul className="navbar-nav">
            <li className="nav-item">
              <NavLink className="nav-link" to="/home">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/search">
                Search Books
              </NavLink>
            </li>
            {isAuthenticated && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/shelf">
                  Shelf
                </NavLink>
              </li>
            )}

            {isAuthenticated && roles?.includes("admin") && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin">
                  Admin
                </NavLink>
              </li>
            )}
          </ul>
          <ul className="navbar-nav ms-auto">
            {isAuthenticated ? (
              <li className="nav-item m-1">
                <LogoutButton />
              </li>
            ) : (
              <li className="nav-item m-1">
                <LoginButton />
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};
