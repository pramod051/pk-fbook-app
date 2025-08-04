import { useState } from "react";
import axios from "axios";

export default function CreatePost({ onPostCreated }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("content", content);
    if (image) formData.append("image", image);

    const res = await axios.post("/api/posts", {
      content,
      image: "", // replace with actual URL if uploading
    }, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });

    onPostCreated(res.data);
    setContent("");
    setImage(null);
  };

  return (
    <div className="bg-white shadow p-4 rounded-2xl mb-4">
      <textarea
        className="w-full border p-2 rounded mb-2"
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} className="mb-2" />
      <button className="bg-blue-600 text-white px-4 py-2 rounded" onClick={handleSubmit}>
        Post
      </button>
    </div>
  );
}
