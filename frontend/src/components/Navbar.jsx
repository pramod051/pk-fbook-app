export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">FaceClone</h1>
        <div className="space-x-4">
          <a href="/home" className="hover:underline">Home</a>
          <a href="/chat" className="hover:underline">Chat</a>
          <a href="/profile" className="hover:underline">Profile</a>
        </div>
      </div>
    </nav>
  );
}
