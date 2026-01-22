import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "../styles/auth.css";

export default function Login() {
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");

  const loginUser = async () => {
    try {
      await signInWithEmailAndPassword(auth, userEmail, userPassword);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={userEmail}
          onChange={(event) => setUserEmail(event.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={userPassword}
          onChange={(event) => setUserPassword(event.target.value)}
        />

        <button onClick={loginUser}>Login</button>

        <div className="auth-toggle">New here? Sign up below 👇</div>
      </div>
    </div>
  );
}
