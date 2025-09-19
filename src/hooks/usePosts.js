import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query, where } from "firebase/firestore";
import { db } from "../services/firebase";

export default function usePosts(filters = {}) {
  const { q = "", type = "all", tag = "" } = filters;
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let qRef = query(
      collection(db, "posts"),
      where("published", "==", true),
      orderBy("createdAt", "desc"),
    );
    const unsub = onSnapshot(qRef, (snap) => {
      let data = snap.docs.map(d => ({ id: d.id, ...d.data() }));

      // type filter (client-side)
      if (type !== "all") data = data.filter(p => p.type === type);

      // tag filter (client-side OR if you store normalized tags you can query by `array-contains`)
      if (tag) data = data.filter(p => (p.tags || []).some(t => t.toLowerCase() === tag.toLowerCase()));

      // text search (title/description)
      if (q) {
        const needle = q.toLowerCase();
        data = data.filter(p =>
          (p.title || "").toLowerCase().includes(needle) ||
          (p.description || "").toLowerCase().includes(needle)
        );
      }

      setPosts(data);
    });
    return () => unsub();
  }, [q, type, tag]);

  return { posts };
}