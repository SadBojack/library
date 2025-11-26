import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { SpinnerLoading } from "../Utils/SpinnerLoading";

export const ManageLibraryPage = () => {
  const { getIdTokenClaims } = useAuth0();

  const [roles, setRoles] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(true);

  const [changeQuantityOfBooksClick, setChangeQuantityOfBooksClick] =
    useState(false);
  const [messagesClick, setMessagesClick] = useState(false);

  useEffect(() => {
    const fetchRoles = async () => {
      const claims = await getIdTokenClaims();
      const fetchedRoles =
        claims?.["https://luv2code-react-library.com/roles"] || [];
      setRoles(fetchedRoles);
      console.log(fetchedRoles);
      setLoading(false);
    };

    fetchRoles();
  }, [getIdTokenClaims]);

  const addBookClickFunction = () => {
    setChangeQuantityOfBooksClick(false);
    setMessagesClick(false);
  };

  const changeQuantityOfBooksClickFunction = () => {
    setChangeQuantityOfBooksClick(true);
    setMessagesClick(false);
  };

  if (loading) {
    return <SpinnerLoading />;
  }

  if (!roles?.includes("admin")) {
    return <Navigate to="/home" />;
  }

  return (
    <div className="container">
      <div className="mt-5">
        <h3>Manage Library</h3>
        <nav>
          <div className="nav nav-tabs" id="nav-tab" role="tablist">
            <button
              className="nav-link active"
              id="nav-add-book-tab"
              data-bs-toggle="tab"
              data-bs-target="#nav-add-book"
              type="button"
              role="tab"
              aria-controls="nav-add-book"
              aria-selected="false"
              onClick={() => addBookClickFunction()}
            >
              Add new book
            </button>
            <button
              className="nav-link"
              id="nav-quantity-tab"
              data-bs-toggle="tab"
              data-bs-target="#nav-quantity"
              type="button"
              role="tab"
              aria-controls="nav-quantity"
              aria-selected="true"
              onClick={() => changeQuantityOfBooksClickFunction()}
            >
              Add new book
            </button>
          </div>
        </nav>
        <div className="tab-content" id="nav-tabContent">
          <div
            className="tab-pane fade show active"
            id="nav-add-book"
            role="tabpanel"
            aria-labelledby="nav-add-book-tab"
          >
            Add new book
          </div>
          <div
            className="tab-pane fade"
            id="nav-quantity"
            role="tabpanel"
            aria-labelledby="nav-quantity-tab"
          >
            {changeQuantityOfBooksClick ? <>Change Quantity</> : <></>}
          </div>
        </div>
      </div>
    </div>
  );
};
