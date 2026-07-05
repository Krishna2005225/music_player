export function setupSearch(inputEl, callback) {
  inputEl.addEventListener('input', () => {
    callback(inputEl.value.trim());
  });
}

export function filterSongs(songs, query) {
  const normalized = query.toLowerCase();
  if (!normalized) return songs;
  return songs.filter((song) => {
    return [song.title, song.artist, song.album, song.genre, song.language, song.movieName, song.heroName]
      .join(' ')
      .toLowerCase()
      .includes(normalized);
  });
}
