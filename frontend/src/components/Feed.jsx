import PostCard from "./PostCard";

export default function Feed({ posts }) {
  return (
    <div className="max-w-2xl mx-auto mt-4 space-y-4">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}
