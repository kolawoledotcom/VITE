function Header(props) {
  return (
    <header className="sticky top-0 z-40 w-full min-h-20 flex flex-wrap items-center justify-between gap-4 px-4 md:px-8 py-4 bg-black">

      <div>
        <h2 className="text-white text-lg md:text-xl font-semibold">
          VITE
        </h2>

        <p className="text-neutral-400 text-xs mt-1">
          Welcome, {props.userName}
        </p>
      </div>

      <div className="flex items-center gap-2 w-full md:w-auto">

        <input
          type="text"
          placeholder="Search songs or artists..."
          value={props.searchTerm}
          onChange={(event) =>
            props.setSearchTerm(event.target.value)
          }
          className="bg-neutral-800 text-white px-4 py-2 rounded-full outline-none w-full md:w-72"
        />

        <button
          onClick={() => props.setSearchTerm("")}
          className="text-neutral-400 hover:text-white"
        >
          Clear
        </button>

      </div>

    </header>
  );
}

export default Header;