import { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";

export default function Profile() {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("/api/posts/feed", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(data.filter(p => p.author._id === JSON.parse(localStorage.getItem("user"))._id));
      setUser(JSON.parse(localStorage.getItem("user")));
    };
    fetch();
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-4 space-y-4">
      <div className="bg-white shadow p-4 rounded-2xl">
        <h2 className="text-xl font-bold">{user.username}</h2>
        <p className="text-gray-600">{user.email}</p>
      </div>
      {posts.map((post) => <PostCard key={post._id} post={post} />)}
    </div>
  );
}
