import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "../styles/auth.css";

export default function Signup() {
  const [userEmail, setUserEmail] = useState("");
  const [userPass, setUserPass] = useState("");

  const createAccount = async () => {
    try {
      await createUserWithEmailAndPassword(auth, userEmail, userPass);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Sign Up</h2>

        <input
          type="email"
          placeholder="Email"
          value={userEmail}
          onChange={(event) => setUserEmail(event.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={userPass}
          onChange={(event) => setUserPass(event.target.value)}
        />

        <button onClick={createAccount}>Create Account</button>

        <div className="auth-toggle">Already have an account? Login above 👆</div>
      </div>
    </div>
  );
}
