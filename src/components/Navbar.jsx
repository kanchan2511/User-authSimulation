import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaHome, FaSignInAlt, FaTachometerAlt, FaSignOutAlt, FaUser } from "react-icons/fa";

const Navbar = () => {
  const { user, handleLogout } = useAuth();

  return (
    <nav>
      <h3 style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}> <FaHome />Auth Demo</h3>
      <div>

        <Link to="/">
          <FaHome /> Home
        </Link>

        {user ? (
          <>
            <Link to="/dashboard">
              <FaTachometerAlt /> Dashboard
            </Link>


            <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", margin: "0 15px" }}>
              <FaUser /> {user.name}
            </span>
            <button onClick={handleLogout} style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
              <FaSignOutAlt /> Logout
            </button>
          </>
        ) : (
          <Link to="/">
            <FaSignInAlt /> Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;