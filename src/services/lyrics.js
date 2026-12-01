const LRCLIB_API = "https://lrclib.net/api";

const normalize = (value) =>
  (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

async function searchLRCLIB(params) {
  const response = await fetch(
    `${LRCLIB_API}/search?${params.toString()}`,
    {
      headers: {
        "X-User-Agent": "VYBE/1.0",
      },
    }
  );

  if (!response.ok) return [];

  return response.json();
}

export async function getLyrics(trackName, artistName) {
  const cleanTitle = normalize(trackName);
  const cleanArtist = normalize(artistName);

  try {
    // First, search using both title and artist
    let params = new URLSearchParams({
      track_name: trackName,
      artist_name: artistName,
    });

    let results = await searchLRCLIB(params);

    let match = results.find((item) => {
      const title = normalize(item.trackName);
      const artist = normalize(item.artistName);

      return (
        title === cleanTitle &&
        (
          artist === cleanArtist ||
          artist.includes(cleanArtist) ||
          cleanArtist.includes(artist)
        )
      );
    });

    // If that fails, search by title alone
    if (!match) {
      params = new URLSearchParams({
        track_name: trackName,
      });

      results = await searchLRCLIB(params);

      // Find an exact title match with available lyrics,
      // even if the uploader name doesn't match the real artist
      match = results.find(
        (item) =>
          normalize(item.trackName) === cleanTitle &&
          (item.plainLyrics || item.syncedLyrics)
      );
    }

    if (match) return match;
  } catch (error) {
    console.error("LRCLIB error:", error);
  }

  // Backup lyrics provider
  try {
    const response = await fetch(
      `https://api.lyrics.ovh/v1/${encodeURIComponent(
        artistName
      )}/${encodeURIComponent(trackName)}`
    );

    if (response.ok) {
      const data = await response.json();

      if (data.lyrics) {
        return {
          plainLyrics: data.lyrics,
          syncedLyrics: null,
        };
      }
    }
  } catch (error) {
    console.error("Lyrics.ovh error:", error);
  }

  return null;
}