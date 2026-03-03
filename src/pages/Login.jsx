import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("role", "admin");
      navigate("/admin");
    } else if (username === "user" && password === "user123") {
      localStorage.setItem("role", "user");
      navigate("/user");
    } else {
      alert("Invalid Credentials");
    }
  };

return (
  <div className="container d-flex justify-content-center align-items-center vh-100">
    <div className="login-card">
      <h2 className="login-title">Welcome Back</h2>

      <input
        type="text"
        placeholder="Username"
        className="form-control mb-3"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="form-control mb-4"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-custom w-100" onClick={handleLogin}>
        LOGIN
      </button>
    </div>
  </div>
);
}

export default Login;