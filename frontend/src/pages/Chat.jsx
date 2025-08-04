export default function PostCard({ post }) {
  return (
    <div className="bg-white shadow rounded-2xl p-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-bold">{post.author.username}</h2>
        <span className="text-sm text-gray-500">{new Date(post.createdAt).toLocaleString()}</span>
      </div>
      <p className="mb-2">{post.content}</p>
      {post.image && <img src={post.image} alt="post" className="rounded-lg mb-2" />}
      <div className="flex justify-between items-center text-sm text-gray-600">
        <span>{post.likes.length} Likes</span>
        <span>{post.comments.length} Comments</span>
      </div>
    </div>
  );
}
