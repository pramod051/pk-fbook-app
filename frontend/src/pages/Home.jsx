import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Feed from "../components/Feed";
import CreatePost from "../components/CreatePost";
import axios from "axios";

export default function Home() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await axios.get("/api/posts/feed", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <Navbar />
      <main className="p-4 max-w-2xl mx-auto">
        <CreatePost onPostCreated={fetchPosts} />
        <Feed posts={posts} />
      </main>
    </div>
  );
}
