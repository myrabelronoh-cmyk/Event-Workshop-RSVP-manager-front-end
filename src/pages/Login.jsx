import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { auth } from "../firebase";

const BACKEND_URL = import.meta.env.VITE_API_URL || "https://event-manager-backend-1-ixx2.onrender.com";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function doLogin(e) {
    e.preventDefault();
    setError("");
    try {
      // FRONTEND -> FIREBASE BACKEND: check email + password
      const credential = await signInWithEmailAndPassword(auth, email, password);
      console.log("firebase login ok", email);

      // FRONTEND -> PYTHON BACKEND: ask "what is this user's role?"
      const token = await credential.user.getIdToken();
      const res = await fetch(`${BACKEND_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      console.log("backend role", data);

      const userRole = data.role || "attendee";
      localStorage.setItem("role", userRole);

      if (userRole === "organizer") {
        navigate("/organizer-dashboard");
      } else {
        navigate("/attendee-dashboard");
      }
    } catch (err) {
      console.log(err.code, err.message);
      if (err.code === "auth/invalid-credential") {
        setError("Wrong email or password");
      } else {
        setError(err.message || "Something went wrong, try again");
      }
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={doLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      <p>No account? <Link to="/register">Register</Link></p>
    </div>
  );
}