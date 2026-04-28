import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-3">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          iNotebook
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === "/" ? "active fw-semibold" : ""}`}
                to="/"
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === "/about" ? "active fw-semibold" : ""}`}
                to="/about"
              >
                About
              </Link>
            </li>
          </ul>
         <form className="d-flex">
  {!localStorage.getItem("token") ? (
    <>
      <Link
        className="btn btn-success rounded-pill px-3"
        role="button"
        to="/login"
      >
        Login
      </Link>

      <Link
        className="btn btn-success rounded-pill px-3 ms-2"
        role="button"
        to="/signup"
      >
        Sign Up
      </Link>
    </>
  ) : (
    <button
      className="btn btn-danger rounded-pill px-3"
      onClick={handleLogout}
    >
      Log Out
    </button>
  )}
</form>
          
        </div>
      </div>

    </nav>
  );
}
