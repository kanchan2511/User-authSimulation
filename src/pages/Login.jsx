import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaSignInAlt } from "react-icons/fa";

function Login() {
  const [username, setUsername] = useState("");
  const { handleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      handleLogin(username);
      navigate("/dashboard");
    }
  };

  return (
    <div className="page-container">
      <div className="login-box">
        <h1>Welcome back !</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit"><FaSignInAlt style={{ marginRight: "8px" }} />Sign in</button>
        </form>
      </div>
    </div>
  );
}

export default Login;