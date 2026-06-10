import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const favorites = useSelector(
    (state) => state.favorites
  );

  return (
    <nav>
      <Link to="/">Home</Link>

      <Link to="/cars">Cars</Link>

      <Link to="/favorites">
        Favorites ({favorites.length})
      </Link>

      {user && (
        <>
          <Link to="/my-bookings">
            My Bookings
          </Link>

          <Link to="/logout">
            Logout
          </Link>
        </>
      )}

      {!user && (
        <>
          <Link to="/register">
            Register
          </Link>

          <Link to="/login">
            Login
          </Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;