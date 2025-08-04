import { useEffect, useState } from "react";
import axios from "axios";

export default function FriendRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await axios.get(`/api/users/${user._id}`);
      setRequests(res.data.friendRequests);
    };
    fetch();
  }, []);

  const accept = async (id) => {
    await axios.post(`/api/posts/accept-request/${id}`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setRequests(requests.filter(r => r !== id));
  };

  return (
    <div className="bg-white p-4 shadow rounded-2xl mt-4">
      <h3 className="text-lg font-semibold mb-2">Friend Requests</h3>
      <ul>
        {requests.map((id) => (
          <li key={id} className="flex justify-between items-center mb-2">
            <span>User ID: {id}</span>
            <button onClick={() => accept(id)} className="bg-green-500 text-white px-3 py-1 rounded">
              Accept
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
