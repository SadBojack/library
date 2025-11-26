import { Navbar } from "./layouts/NavbarAndFooter/Navbar";
import "./App.css";
import { Footer } from "./layouts/NavbarAndFooter/Footer";
import { HomePage } from "./layouts/HomePage/HomePage";
import { SearchBooksPage } from "./layouts/SearchBooksPage/SearchBooksPage";
import { Navigate, Route, Routes } from "react-router-dom";
import { BookCheckoutPage } from "./layouts/BookCheckoutPage/BookCheckoutPage";
import { ReviewListPage } from "./layouts/BookCheckoutPage/ReviewListPage/ReviewListPage";
import { ShelfPage } from "./layouts/ShelfPage/ShelfPage";
import { SecureRoute } from "./SecureRoute";
import { CallbackPage } from "./Auth/CallbackPage";
import { ManageLibraryPage } from "./layouts/ManageLibraryPage/ManageLibraryPage";

export const App = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/search" element={<SearchBooksPage />} />
          <Route path="/checkout/:bookId" element={<BookCheckoutPage />} />
          {/* <Route path="/login" element={<LoginButton />} /> */}
          <Route path="/callback" element={<CallbackPage />} />
          <Route path="/reviewlist/:bookId" element={<ReviewListPage />} />
          <Route element={<SecureRoute />}>
            <Route path="/shelf" element={<ShelfPage />} />
            <Route path="/admin" element={<ManageLibraryPage />} />
          </Route>
        </Routes>
      </div>
      <Footer />
    </div>
  );
};
