import { FaHome, FaAlignLeft, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

function Sidebar({ activePage, onNavigate, onLogout }) {
  const navItems = [
    { name: "Home", icon: <FaHome />, page: "home" },
    { name: "Lyrics", icon: <FaAlignLeft />, page: "lyrics" },
    { name: "Account", icon: <FaUserCircle />, page: "account" },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-64 min-h-screen sticky top-0 bg-black text-white p-6 shrink-0">
        <h1 className="text-3xl font-bold mb-10">
          VITE
        </h1>

        <nav className="flex flex-col gap-6">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex items-center gap-4 text-left font-semibold transition ${
                activePage === item.page
                  ? "text-green-400"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>

        <button
          onClick={onLogout}
          className="flex items-center gap-4 mt-6 text-neutral-400 hover:text-red-400 transition font-semibold"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </aside>

      {/* Mobile header */}
      <header className="md:hidden fixed top-0 left-0 w-full bg-black text-white px-5 py-3 z-40">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold">VITE</h1>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 text-sm text-neutral-400 hover:text-red-400"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>

        <nav className="flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex items-center gap-2 text-sm font-semibold ${
                activePage === item.page
                  ? "text-green-400"
                  : "text-neutral-400"
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>
      </header>
    </>
  );
}

export default Sidebar;