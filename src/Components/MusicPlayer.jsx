import {
  FaPlay,
  FaPause,
  FaStepBackward,
  FaStepForward,
} from "react-icons/fa";

function MusicPlayer(props) {
  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-0 left-0 w-full min-h-28 bg-neutral-950 border-t border-neutral-800 px-3 md:px-6 py-3 flex flex-col md:flex-row items-center gap-3 z-50">

      {/* Song information - LEFT */}
      <div className="flex items-center gap-3 w-full md:w-1/4 md:shrink-0 min-w-0">
        <div className="w-11 h-11 md:w-14 md:h-14 shrink-0 rounded-md overflow-hidden bg-neutral-800 flex items-center justify-center">
          {props.currentSong?.artwork ? (
            <img
              src={props.currentSong.artwork}
              alt="Album artwork"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-2xl text-white">♪</span>
          )}
        </div>

        <div className="min-w-0">
          <h4 className="text-white font-semibold text-sm truncate">
            {props.currentSong?.title || "No song selected"}
          </h4>

          <p className="text-neutral-400 text-xs truncate">
            {props.currentSong?.artist || "Search for music"}
          </p>
        </div>
      </div>

      {/* Playback controls - REMAINING SPACE */}
      <div className="flex flex-col items-center gap-2 w-full md:flex-1 md:min-w-0">

        <div className="flex items-center justify-center gap-8">
          <button
            onClick={props.onPrevious}
            disabled={!props.hasSongs}
            className="text-neutral-400 hover:text-white disabled:opacity-30 transition"
            aria-label="Previous song"
          >
            <FaStepBackward size={18} />
          </button>

          <button
            onClick={props.onPlayPause}
            disabled={!props.hasSongs}
            className="bg-white text-black rounded-full w-10 h-10 flex items-center justify-center hover:scale-105 transition disabled:opacity-30"
            aria-label={props.isPlaying ? "Pause" : "Play"}
          >
            {props.isPlaying ? (
              <FaPause size={16} />
            ) : (
              <FaPlay size={16} />
            )}
          </button>

          <button
            onClick={props.onNext}
            disabled={!props.hasSongs}
            className="text-neutral-400 hover:text-white disabled:opacity-30 transition"
            aria-label="Next song"
          >
            <FaStepForward size={18} />
          </button>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-neutral-400 text-xs w-9 text-right">
            {formatTime(props.currentTime)}
          </span>

          <input
            type="range"
            min="0"
            max={props.duration || 0}
            value={props.currentTime}
            onChange={(event) =>
              props.onSeek(Number(event.target.value))
            }
            disabled={!props.duration}
            className="flex-1 cursor-pointer accent-green-500"
          />

          <span className="text-neutral-400 text-xs w-9">
            {formatTime(props.duration)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default MusicPlayer;