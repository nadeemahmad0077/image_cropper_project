import { useEffect, useState } from "react";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { auth, db } from "../firebase";

export default function Gallery() {
  const [historyList, setHistoryList] = useState([]);

  useEffect(() => {
    const currentUserId = auth?.currentUser?.uid;
    if (!currentUserId) return;

    const uploadsRef = collection(db, "uploads");
    const uploadsQuery = query(
      uploadsRef,
      where("userId", "==", currentUserId),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(uploadsQuery, (snapshot) => {
      const allScans = snapshot.docs.map((item) => {
        return { id: item.id, ...item.data() };
      });
      setHistoryList(allScans);
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      <h2>Scan History</h2>

      {historyList.map((item) => {
        return (
          <div key={item.id} className="card">
            <p>
              <strong>{item.filename}</strong>
            </p>
            <p>Status: {item.status}</p>
            <p>Auto-crop: {item.autoCrop ? "Yes" : "No"}</p>
          </div>
        );
      })}
    </>
  );
}
