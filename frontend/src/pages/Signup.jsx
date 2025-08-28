import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const handleSignup = () => {
    // 🔹 Later: call backend to create account
    navigate("/login"); // after signup go back to login
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Signup</h1>
      <input type="text" placeholder="Username" style={{ marginRight: "10px" }} />
      <input type="password" placeholder="Password" style={{ marginRight: "10px" }} />
      <button onClick={handleSignup}>Signup</button>

      <p>
        Already have an account?{" "}
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>
    </div>
  );
}

export default Signup;
