import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // later connect backend here
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Login</h1>
      <input type="text" placeholder="Username" style={{ marginRight: "10px" }} />
      <input type="password" placeholder="Password" style={{ marginRight: "10px" }} />
      <button onClick={handleLogin}>Login</button>

      <p>
        Don’t have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/signup")}
        >
          Signup
        </span>
      </p>
    </div>
  );
}

export default Login;
