import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Gallery from "./pages/Gallery";
import UploadPanel from "./components/Uploadpanel.jsx";

import "./styles/layout.css";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stopListening = onAuthStateChanged(auth, (loggedUser) => {
      setUser(loggedUser);
    });

    return () => stopListening();
  }, []);

  if (!user) {
    return (
      <>
        <Login />
        <Signup />
      </>
    );
  }

  const logoutUser = async () => {
    await signOut(auth);
  };

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <div className="app-header">
          <h3>Welcome {user.email}</h3>
          <button onClick={logoutUser}>Logout</button>
        </div>

        <div className="card">
          <UploadPanel />
        </div>

        <div className="card">
          <Gallery />
        </div>
      </div>
    </div>
  );
}
