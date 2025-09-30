import { useAuth } from "../context/AuthContext";
import { FaSignOutAlt } from "react-icons/fa";
export default function Dashboard() {
  const { user, handleLogout } = useAuth();

  return (
    <div className="page-container">
      <div className="login-box">
        <h1>Welcome {user?.name}!</h1>
        <button onClick={handleLogout} className="logout"><FaSignOutAlt style={{ marginRight: "8px" }} /> Sign Out</button>
      </div>
    </div>
  );
}