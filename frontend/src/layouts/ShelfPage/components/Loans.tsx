import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useState } from "react";
import ShelfCurrentLoans from "../../../models/ShelfCurrentLoans";
import { SpinnerLoading } from "../../Utils/SpinnerLoading";
import { Link } from "react-router-dom";
import { LoansModal } from "./LoansModal";

export const Loans = () => {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const [httpError, setHttpError] = useState(null);

  // Current Loans
  const [shelfCurrentLoans, setShelfCurrentLoans] = useState<
    ShelfCurrentLoans[]
  >([]);

  const [isLoadingUserLoans, setIsLoadingUserLoans] = useState(true);
  const [checkout, setCheckout] = useState(false);

  useEffect(() => {
    const fetchUserCurrentLoans = async () => {
      if (isAuthenticated) {
        const token = await getAccessTokenSilently();
        const url = `http://localhost:8080/api/books/secure/currentloans`;
        const requestOptions = {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        };
        const shelfCurrentLoansResponse = await fetch(url, requestOptions);

        if (!shelfCurrentLoansResponse.ok) {
          throw new Error("Something Went Wrong");
        }

        const shelfCurrentLoansResponseJson =
          await shelfCurrentLoansResponse.json();
        setShelfCurrentLoans(shelfCurrentLoansResponseJson);
      }
      setIsLoadingUserLoans(false);
    };

    fetchUserCurrentLoans().catch((error: any) => {
      setIsLoadingUserLoans(false);
      setHttpError(error.message);
    });
    window.scrollTo(0, 0);
  }, [isAuthenticated, checkout]);

  if (isLoadingUserLoans) {
    <SpinnerLoading />;
  }

  if (httpError) {
    return (
      <div className="container m-5">
        <p>{httpError}</p>
      </div>
    );
  }

  const returnBook = async (bookId: number) => {
    const token = await getAccessTokenSilently();
    const url = `http://localhost:8080/api/books/secure/return?bookId=${bookId}`;
    const requestOptions = {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    const returnResponse = await fetch(url, requestOptions);
    if (!returnResponse.ok) {
      throw new Error("Something went wrong!");
    }

    setCheckout(!checkout);
  };

  const renewLoan = async (bookId: number) => {
    const token = await getAccessTokenSilently();
    const url = `http://localhost:8080/api/books/secure/renew/loan?bookId=${bookId}`;
    const requestOptions = {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    };

    const returnResponse = await fetch(url, requestOptions);

    if (!returnResponse.ok) {
      throw new Error("Something went wrong!");
    }

    setCheckout(!checkout);
  };

  return (
    <div>
      {/* Desktop */}
      <div className="d-none d-lg-block mt-2">
        {shelfCurrentLoans.length > 0 ? (
          <>
            <h5>Current Loans: </h5>
            {shelfCurrentLoans.map((x) => (
              <div key={x.book.id}>
                <div className="row mt-3 mb-3">
                  <div className="col-4 col-md-4 container">
                    {x.book?.img ? (
                      <img
                        src={x.book?.img}
                        width="226"
                        height="349"
                        alt="Book"
                      />
                    ) : (
                      <img
                        src="/Images/BooksImages/book-luv2code-1000.png"
                        width="226"
                        height="349"
                        alt="book"
                      />
                    )}
                  </div>
                  <div className="card col-3 col-md-3 container d-flex">
                    <div className="card-body">
                      <div className="mt-3">
                        <h4>Loan Options</h4>
                        {x.daysLeft > 0 && (
                          <p className="text-secondary">
                            Due in {x.daysLeft} days.
                          </p>
                        )}
                        {x.daysLeft === 0 && (
                          <p className="text-success">Due today</p>
                        )}
                        {x.daysLeft < 0 && (
                          <p className="text-danger">
                            Past due by {x.daysLeft} days.
                          </p>
                        )}
                        <div className="list-group mt-3">
                          <button
                            className="list-group-item list-group-item-action"
                            aria-current="true"
                            data-bs-toggle="modal"
                            data-bs-target={`#modal${x.book.id}`}
                          >
                            Manage Loan
                          </button>
                          <Link
                            to="/search"
                            className="list-group-item list-group-item-action"
                          >
                            Search more books?
                          </Link>
                        </div>
                      </div>
                      <hr />
                      <p className="mt-3">
                        Help others find their adventure by reviewing your loan
                      </p>
                      <Link
                        className="btn btn-primary"
                        to={`/checkout/${x.book.id}`}
                      >
                        Leave a review
                      </Link>
                    </div>
                  </div>
                </div>
                <hr />
                <LoansModal
                  shelfCurrentLoan={x}
                  mobile={false}
                  returnBook={returnBook}
                  renewLoan={renewLoan}
                />
              </div>
            ))}
          </>
        ) : (
          <>
            <h3 className="mt-3">Currently no loans</h3>
            <Link className="btn btn-primary" to={`search`}>
              Search for a new book
            </Link>
          </>
        )}
      </div>

      {/* Mobile */}
      <div className="container d-lg-none mt-2">
        {shelfCurrentLoans.length > 0 ? (
          <>
            <h5 className="mb-3">Current Loans: </h5>
            {shelfCurrentLoans.map((x) => (
              <div key={x.book.id}>
                <div className="d-flex justify-content-center align-items-center">
                  {x.book?.img ? (
                    <img
                      src={x.book?.img}
                      width="226"
                      height="349"
                      alt="Book"
                    />
                  ) : (
                    <img
                      src="/Images/BooksImages/book-luv2code-1000.png"
                      width="226"
                      height="349"
                      alt="book"
                    />
                  )}
                </div>
                <div className="card d-flex mt-5 mb-3">
                  <div className="card-body container">
                    <div className="mt-3">
                      <h4>Loan Options</h4>
                      {x.daysLeft > 0 && (
                        <p className="text-secondary">
                          Due in {x.daysLeft} days.
                        </p>
                      )}
                      {x.daysLeft === 0 && (
                        <p className="text-success">Due today</p>
                      )}
                      {x.daysLeft < 0 && (
                        <p className="text-danger">
                          Past due by {x.daysLeft} days.
                        </p>
                      )}
                      <div className="list-group mt-3">
                        <button
                          className="list-group-item list-group-item-action"
                          aria-current="true"
                          data-bs-toggle="modal"
                          data-bs-target={`#mobilemodal${x.book.id}`}
                        >
                          Manage Loan
                        </button>
                        <Link
                          to="/search"
                          className="list-group-item list-group-item-action"
                        >
                          Search more books?
                        </Link>
                      </div>
                    </div>
                    <hr />
                    <p className="mt-3">
                      Help others find their adventure by reviewing your loan
                    </p>
                    <Link
                      className="btn btn-primary"
                      to={`/checkout/${x.book.id}`}
                    >
                      Leave a review
                    </Link>
                  </div>
                </div>

                <hr />
                <LoansModal
                  shelfCurrentLoan={x}
                  mobile={true}
                  returnBook={returnBook}
                  renewLoan={renewLoan}
                />
              </div>
            ))}
          </>
        ) : (
          <>
            <h3 className="mt-3">Currently no loans</h3>
            <Link className="btn btn-primary" to={`search`}>
              Search for a new book
            </Link>
          </>
        )}
      </div>
    </div>
  );
};
