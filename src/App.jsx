import { useState, useRef, useEffect } from "react";
import Sidebar from "./Components/Sidebar";
import Header from "./Components/Header";
import SongCard from "./Components/SongCard";
import MusicPlayer from "./Components/MusicPlayer";
import Account from "./Components/Account";
import {
  searchTracks,
  getStreamUrl,
  getTrendingTracks,
} from "./services/audius";
import { getLyrics } from "./services/lyrics";
import LandingPage from "./Auth/LandingPage";
import AuthPage from "./Auth/AuthPage";
import { supabase } from "./services/supabase";

function MusicDashboard({ user }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [songs, setSongs] = useState([]);
  const [trendingSongs, setTrendingSongs] = useState([]);
  const [playbackSongs, setPlaybackSongs] = useState([]);

  const [homeLoading, setHomeLoading] = useState(true);
  const [homeError, setHomeError] = useState("");

  const [currentSong, setCurrentSong] = useState(null);
  const [activePage, setActivePage] = useState("home");

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [lyrics, setLyrics] = useState("");
  const [lyricsLoading, setLyricsLoading] = useState(false);
  const [lyricsError, setLyricsError] = useState("");

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);

  // Search Audius
  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) return;



    let active = true;

    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);
        setError("");

        const results = await searchTracks(query);

        console.log("TRACK METADATA:", {
          title: results[0]?.title,
          uploader: results[0]?.user?.name,
          artists: results[0]?.artists,
          artistName: results[0]?.artist_name,
          coverOriginalArtist: results[0]?.cover_original_artist,
          description: results[0]?.description,
        });

        if (!active) return;

        const formattedSongs = results.map((track) => ({
          id: track.id,
          title: track.title,
          artist: track.user?.name || "Unknown Artist",
          artwork:
            track.artwork?.["480x480"] ||
            track.artwork?.["150x150"] ||
            null,
          streamUrl: getStreamUrl(track.id),
          duration: track.duration,
        }));

        setSongs(formattedSongs);
      } catch (err) {
        if (!active) return;

        console.error("Search error:", err);
        setError("Unable to search for music. Please try again.");
        setSongs([]);
      } finally {
        if (active) setIsLoading(false);
      }
    }, 500);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  // Fetch trending music for Home page
  useEffect(() => {
    let active = true;

    async function loadTrendingMusic() {
      try {
        setHomeLoading(true);
        setHomeError("");

        const results = await getTrendingTracks();

        if (!active) return;

        const formattedSongs = results.map((track) => ({
          id: track.id,
          title: track.title,
          artist: track.user?.name || "Unknown Artist",
          artwork:
            track.artwork?.["480x480"] ||
            track.artwork?.["150x150"] ||
            null,
          streamUrl: getStreamUrl(track.id),
          duration: track.duration,
        }));

        setTrendingSongs(formattedSongs);
      } catch (err) {
        if (!active) return;

        console.error("Trending music error:", err);
        setHomeError("Unable to load trending music.");
      } finally {
        if (active) setHomeLoading(false);
      }
    }

    loadTrendingMusic();

    return () => {
      active = false;
    };
  }, []);

  // Play selected song
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentSong) return;

    audio.pause();
    audio.load();

    setCurrentTime(0);
    setDuration(0);

    audio.play().catch((err) => {
      console.error("Playback error:", err);
      setIsPlaying(false);
    });
  }, [currentSong]);

  // Fetch lyrics for selected song
  useEffect(() => {

    if (!currentSong) return;




    let active = true;

    async function fetchLyrics() {
      try {
        setLyrics("");
        setLyricsError("");
        setLyricsLoading(true);

        const result = await getLyrics(
          currentSong.title,
          currentSong.artist,
          currentSong.duration
        );

        if (!active) return;

        if (result) {
          setLyrics(
            result.plainLyrics ||
            result.syncedLyrics ||
            ""
          );

          if (!result.plainLyrics && !result.syncedLyrics) {
            setLyricsError("Lyrics are not available for this song.");
          }
        } else {
          setLyricsError("No lyrics found for this song.");
        }
      } catch (err) {
        if (!active) return;

        console.error("Lyrics error:", err);
        setLyricsError("Unable to load lyrics. Please try again.");
      } finally {
        if (active) setLyricsLoading(false);
      }
    }

    fetchLyrics();

    return () => {
      active = false;
    };
  }, [currentSong]);

  // Select song
  const handleSongSelect = (song, queue) => {
    if (queue) {
      setPlaybackSongs(queue);
    }

    setCurrentSong(song);
  };

  // Play and pause
  const handlePlayPause = () => {
    const audio = audioRef.current;

    if (!audio || !currentSong) return;

    if (audio.paused) {
      audio.play().catch((err) => {
        console.error("Playback error:", err);
      });
    } else {
      audio.pause();
    }
  };

  // Next song
  const handleNext = () => {
    if (playbackSongs.length === 0) return;

    const currentIndex = playbackSongs.findIndex(
      (song) => song.id === currentSong?.id
    );

    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + 1) % playbackSongs.length;

    setCurrentSong(playbackSongs[nextIndex]);
  };

  // Previous song
  const handlePrevious = () => {
    if (playbackSongs.length === 0) return;

    const currentIndex = playbackSongs.findIndex(
      (song) => song.id === currentSong?.id
    );

    const previousIndex =
      currentIndex <= 0
        ? playbackSongs.length - 1
        : currentIndex - 1;

    setCurrentSong(playbackSongs[previousIndex]);
  };

  // Seek
  const handleSeek = (newTime) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex">

      <audio
        ref={audioRef}
        src={currentSong?.streamUrl || undefined}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={handleNext}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration);
          }
        }}
      />

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={async () => {
          const { error } = await supabase.auth.signOut();

          if (error) {
            console.error("Logout failed:", error);
          }
        }}
      />

      <main className="flex-1 min-w-0 p-4 pt-28 pb-44 md:p-6 md:pb-32">

        <Header
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          userName={
            user.user_metadata?.display_name ||
            user.email?.split("@")[0] ||
            "Listener"
          }
        />

        {/* Home page */}
        {activePage === "home" && (
          <section className="mt-8">

            <h2 className="text-white text-2xl font-bold mb-6">
              {searchTerm.trim() ? "Search Results" : "Trending Music"}
            </h2>

            {/* Search results */}
            {searchTerm.trim() ? (
              <>
                {isLoading && (
                  <p className="text-neutral-400 mb-5">
                    Searching for music...
                  </p>
                )}

                {error && (
                  <p className="text-red-400 mb-5">
                    {error}
                  </p>
                )}

                {!isLoading && !error && songs.length === 0 && (
                  <p className="text-neutral-400 mb-5">
                    No songs found. Try another search.
                  </p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {songs.map((song) => (
                    <SongCard
                      key={song.id}
                      title={song.title}
                      artist={song.artist}
                      artwork={song.artwork}
                      onClick={() => handleSongSelect(song, songs)}
                      isSelected={currentSong?.id === song.id}
                    />
                  ))}
                </div>
              </>
            ) : (
              <>
                {homeLoading && (
                  <p className="text-neutral-400 mb-5">
                    Loading music...
                  </p>
                )}

                {homeError && (
                  <p className="text-red-400 mb-5">
                    {homeError}
                  </p>
                )}

                {!homeLoading && !homeError && trendingSongs.length === 0 && (
                  <p className="text-neutral-400">
                    No music available right now.
                  </p>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {trendingSongs.map((song) => (
                    <SongCard
                      key={song.id}
                      title={song.title}
                      artist={song.artist}
                      artwork={song.artwork}
                      onClick={() => handleSongSelect(song, trendingSongs)}
                      isSelected={currentSong?.id === song.id}
                    />
                  ))}
                </div>
              </>
            )}

          </section>
        )}

        {/* Lyrics page */}
        {activePage === "lyrics" && (
          <section className="mt-8 mb-8">

            <h2 className="text-white text-2xl font-bold mb-6">
              Lyrics
            </h2>

            {!currentSong && (
              <p className="text-neutral-400">
                Select a song from Home to see its lyrics here.
              </p>
            )}

            {currentSong && (
              <div className="bg-neutral-800 rounded-2xl p-5 md:p-8">

                <h3 className="text-white text-xl font-bold mb-2">
                  {currentSong.title}
                </h3>

                <p className="text-neutral-400 text-sm mb-6">
                  {currentSong.artist}
                </p>

                {lyricsLoading && (
                  <p className="text-neutral-400">
                    Finding lyrics...
                  </p>
                )}

                {lyricsError && (
                  <p className="text-neutral-400">
                    {lyricsError}
                  </p>
                )}

                {lyrics && (
                  <pre className="text-neutral-200 text-sm md:text-base leading-8 whitespace-pre-wrap font-sans">
                    {lyrics}
                  </pre>
                )}

              </div>
            )}

          </section>
        )}
        {/* Account page */}
        {activePage === "account" && (
          <Account user={user} />
        )}
      </main>

      <MusicPlayer
        currentSong={currentSong || {}}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        onNext={handleNext}
        onPrevious={handlePrevious}
        hasSongs={Boolean(currentSong)}
      />

    </div>
  );
}

function App() {
  const [session, setSession] = useState(null);
  const [authMode, setAuthMode] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Session error:", error);
      }

      setSession(data?.session ?? null);
      setCheckingSession(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);

      if (event === "PASSWORD_RECOVERY") {
        setAuthMode("reset");
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">
        Loading VITE...
      </div>
    );
  }

  if (authMode === "reset") {
    return (
      <AuthPage
        mode={authMode}
        onModeChange={setAuthMode}
        onBack={() => setAuthMode(null)}
        onAuthSuccess={async () => {
          const { data } = await supabase.auth.getSession();
          setSession(data.session);
          setAuthMode(null);
        }}
      />
    );
  }

  if (session) {
    return <MusicDashboard user={session.user} />;
  }

  if (authMode) {
    return (
      <AuthPage
        mode={authMode}
        onModeChange={setAuthMode}
        onBack={() => setAuthMode(null)}
        onAuthSuccess={async () => {
          const { data } = await supabase.auth.getSession();
          setSession(data.session);
        }}
      />
    );
  }
  return (
    <LandingPage
      onSignIn={() => setAuthMode("signin")}
      onSignUp={() => setAuthMode("signup")}
    />
  );
}

export default App;
