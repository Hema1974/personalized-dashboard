function Sidebar({ setActiveSection }) {
  return (
    <div className="w-64 h-screen bg-white shadow-md p-6">
      <h2 className="text-xl font-bold mb-8">Dashboard</h2>

      <ul className="space-y-4">
        <li
          onClick={() => setActiveSection("feed")}
          className="cursor-pointer hover:text-blue-500"
        >
          Feed
        </li>

        <li
          onClick={() => setActiveSection("trending")}
          className="cursor-pointer hover:text-blue-500"
        >
          Trending
        </li>

        <li
          onClick={() => setActiveSection("favorites")}
          className="cursor-pointer hover:text-blue-500"
        >
          Favorites
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;