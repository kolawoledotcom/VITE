function SongCard(props) {
  return (
    <div
      onClick={props.onClick}
      className={`w-full min-w-0 p-3 md:p-4 rounded-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
        props.isSelected
          ? "bg-neutral-700"
          : "bg-neutral-800 hover:bg-neutral-700"
      }`}
    >
      {/* Album artwork */}
      <div className="w-full aspect-square rounded-lg mb-4 overflow-hidden bg-neutral-700 flex items-center justify-center shadow-lg">
        {props.artwork ? (
          <img
            src={props.artwork}
            alt={`${props.title} album artwork`}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-5xl text-white">♪</span>
        )}
      </div>

      <h3 className="text-white font-bold mb-1 truncate">
        {props.title}
      </h3>

      <p className="text-neutral-400 text-sm truncate">
        {props.artist}
      </p>

      {props.isSelected && (
        <p className="text-green-400 text-xs mt-3 font-semibold">
          NOW SELECTED
        </p>
      )}
    </div>
  );
}

export default SongCard;