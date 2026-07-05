const audio = document.getElementById('audio');
const playButton = document.getElementById('playButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const restartButton = document.getElementById('restartButton');
const shuffleButton = document.getElementById('shuffleButton');
const repeatButton = document.getElementById('repeatButton');
const favoriteButton = document.getElementById('favoriteButton');
const muteButton = document.getElementById('muteButton');
const volumeSlider = document.getElementById('volumeSlider');
const volumeLabel = document.getElementById('volumeLabel');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const progressHandle = document.getElementById('progressHandle');
const currentTimeLabel = document.getElementById('currentTime');
const durationTimeLabel = document.getElementById('durationTime');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const trackAlbum = document.getElementById('trackAlbum');
const trackYear = document.getElementById('trackYear');
const artistPic = document.getElementById('artistPic');
const cover = document.getElementById('cover');
const lyricsToggle = document.getElementById('lyricsToggle');
const lyricsPanel = document.getElementById('lyricsPanel');
const lyricsContent = document.getElementById('lyricsContent');
const playlistElement = document.getElementById('playlist');
const categoryList = document.getElementById('categoryList');
const albumCover = document.getElementById('albumCover');
const albumName = document.getElementById('albumName');
const albumArtist = document.getElementById('albumArtist');
const albumYear = document.getElementById('albumYear');
const recentList = document.getElementById('recentList');
const playlistCount = document.getElementById('playlistCount');
const searchInput = document.getElementById('searchInput');
const themeButton = document.getElementById('themeButton');
const toast = document.getElementById('toast');
const equalizer = document.getElementById('equalizer');

const songs = [
  {
    id: 1,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    year: '2020',
    category: 'Pop',
    duration: '03:22',
    file: 'https://storage.googleapis.com/automotive-media/AllofMe.mp3',
    cover: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=512&q=80',
    artistPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
    lyrics: 'I said, ooh, I''m blinded by the lights\nNo, I can''t sleep until I feel your touch\nI said, ooh, I''m drowning in the night\nOh, when I''m like this, you're the one I trust.',
  },
  {
    id: 2,
    title: 'Dance Monkey',
    artist: 'Tones and I',
    album: 'The Kids Are Coming',
    year: '2019',
    category: 'Pop',
    duration: '03:29',
    file: 'https://storage.googleapis.com/automotive-media/music.mp3',
    cover: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=512&q=80',
    artistPhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&q=80',
    lyrics: 'They say, "Oh my god, I see the way you shine"\nTake your hand, my dear, and place them both in mine\nYou know you stopped me dead while I was passing by\nAnd now I beg to see you dance just one more time.',
  },
  {
    id: 3,
    title: 'Memories',
    artist: 'Maroon 5',
    album: 'Jordi',
    year: '2019',
    category: 'Pop',
    duration: '03:09',
    file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=512&q=80',
    artistPhoto: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=256&q=80',
    lyrics: 'Toast to the ones here today\nToast to the ones that I lost on the way\n'Cause the drinks bring back all the memories\nAnd the memories bring back, memories bring back you.',
  },
  {
    id: 4,
    title: 'Counting Stars',
    artist: 'OneRepublic',
    album: 'Native',
    year: '2013',
    category: 'Pop',
    duration: '04:17',
    file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=512&q=80',
    artistPhoto: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=256&q=80',
    lyrics: 'Lately, I been, I been losing sleep\nDreaming about the things that we could be\nBut baby, I been, I been praying hard\nSaid no more counting dollars, we will be counting stars.',
  },
  {
    id: 5,
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    year: '2020',
    category: 'Pop',
    duration: '03:24',
    file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=512&q=80',
    artistPhoto: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=256&q=80',
    lyrics: 'If you wanna run away with me, I know a galaxy\nAnd I can take you for a ride\nI had a premonition that we fell into a rhythm\nWhere the music don''t stop for life.',
  },
];

const categories = ['All', 'Pop', 'Rock', 'Hip-Hop', 'Classical', 'Lo-Fi', 'Jazz', 'EDM'];

let currentIndex = 0;
let isPlaying = false;
let isSeeking = false;
let repeatMode = localStorage.getItem('musicPlayerRepeat') || 'all';
let shuffleMode = JSON.parse(localStorage.getItem('musicPlayerShuffle')) || false;
let favorites = JSON.parse(localStorage.getItem('musicPlayerFavorites')) || [];
let recentPlays = JSON.parse(localStorage.getItem('musicPlayerRecent')) || [];
let theme = localStorage.getItem('musicPlayerTheme') || 'dark';
let volumeValue = Number(localStorage.getItem('musicPlayerVolume')) || 75;
let searchQuery = '';
let selectedCategory = 'All';

function formatTime(value) {
  const minutes = Math.floor(value / 60) || 0;
  const seconds = Math.floor(value % 60) || 0;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

function updateTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  themeButton.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('musicPlayerTheme', theme);
}

function applyTrackCover(track) {
  cover.style.backgroundImage = `url('${track.cover}')`;
  albumCover.style.backgroundImage = `url('${track.cover}')`;
  cover.style.backgroundColor = 'rgba(124, 58, 237, 0.35)';
}

function renderTrackDetails(track) {
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  trackAlbum.textContent = track.album;
  trackYear.textContent = track.year;
  albumName.textContent = track.album;
  albumArtist.textContent = track.artist;
  albumYear.textContent = track.year;
  applyTrackCover(track);
  artistPic.src = track.artistPhoto;
  artistPic.alt = `${track.artist} photo`;
  favoriteButton.classList.toggle('active', favorites.includes(track.id));
  favoriteButton.textContent = favorites.includes(track.id) ? '❤️ Favorited' : '♡ Favorite';
}

function loadTrack(index) {
  currentIndex = index;
  const track = songs[currentIndex];
  audio.src = track.file;
  audio.currentTime = Number(localStorage.getItem('musicPlayerTime')) || 0;
  renderTrackDetails(track);
  highlightActiveSong();
  updateToastNowPlaying(track);
}

function playAudio() {
  audio.play().then(() => {
    isPlaying = true;
    playButton.textContent = '⏸️';
    equalizer.classList.add('playing');
    document.getElementById('playingBadge').textContent = 'Now Playing';
  }).catch(() => {
    showToast('Unable to play audio. Add your songs to the music folder.');
  });
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  playButton.textContent = '▶️';
  equalizer.classList.remove('playing');
}

function togglePlay() {
  if (isPlaying) pauseAudio(); else playAudio();
}

function nextTrack() {
  if (shuffleMode) {
    currentIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentIndex = (currentIndex + 1) % songs.length;
  }
  loadTrack(currentIndex);
  playAudio();
}

function prevTrack() {
  if (audio.currentTime > 5) {
    audio.currentTime = 0;
  } else {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadTrack(currentIndex);
    playAudio();
  }
}

function restartTrack() {
  audio.currentTime = 0;
  showToast('Restarted current song');
}

function toggleShuffle() {
  shuffleMode = !shuffleMode;
  shuffleButton.classList.toggle('active', shuffleMode);
  showToast(shuffleMode ? 'Shuffle enabled' : 'Shuffle disabled');
  localStorage.setItem('musicPlayerShuffle', JSON.stringify(shuffleMode));
}

function cycleRepeat() {
  if (repeatMode === 'all') repeatMode = 'one';
  else if (repeatMode === 'one') repeatMode = 'none';
  else repeatMode = 'all';
  repeatButton.classList.toggle('active', repeatMode !== 'none');
  repeatButton.textContent = repeatMode === 'one' ? 'Repeat One' : repeatMode === 'all' ? 'Repeat All' : 'No Repeat';
  localStorage.setItem('musicPlayerRepeat', repeatMode);
  showToast(`Repeat: ${repeatMode}`);
}

function setVolume(value) {
  audio.volume = value / 100;
  volumeLabel.textContent = `${value}%`;
  localStorage.setItem('musicPlayerVolume', value);
  volumeSlider.value = value;
}

function toggleMute() {
  if (audio.muted) {
    audio.muted = false;
    muteButton.textContent = '🔈';
    setVolume(volumeValue);
    showToast(`Volume restored: ${volumeValue}%`);
  } else {
    audio.muted = true;
    muteButton.textContent = '🔇';
    showToast('Muted');
  }
}

function updateProgress() {
  if (!isSeeking) {
    currentTimeLabel.textContent = formatTime(audio.currentTime);
    durationTimeLabel.textContent = formatTime(audio.duration || 0);
    const percent = (audio.currentTime / audio.duration || 0) * 100;
    progressFill.style.width = `${percent}%`;
    progressHandle.style.left = `${percent}%`;
    localStorage.setItem('musicPlayerTime', audio.currentTime);
  }
}

function seek(event) {
  const rect = progressBar.getBoundingClientRect();
  const offset = event.clientX - rect.left;
  const percent = Math.min(Math.max(offset / rect.width, 0), 1);
  audio.currentTime = percent * audio.duration;
  updateProgress();
}

function renderPlaylist(filteredSongs = songs) {
  playlistCount.textContent = `${filteredSongs.length} songs`;
  playlistElement.innerHTML = filteredSongs.map((song, index) => {
    const isActive = song.id === songs[currentIndex].id ? 'active' : '';
    return `
      <button class="song-card ${isActive}" data-index="${songs.findIndex((item) => item.id === song.id)}">
        <span class="song-number">${index + 1}</span>
        <span class="song-cover"><img src="${song.artistPhoto}" alt="${song.artist}" /></span>
        <div class="song-card-meta">
          <h4>${song.title}</h4>
          <p>${song.artist}</p>
        </div>
        <span class="song-duration">${song.duration}</span>
      </button>
    `;
  }).join('');

  playlistElement.querySelectorAll('.song-card').forEach((card) => {
    card.addEventListener('click', () => {
      const index = Number(card.dataset.index);
      loadTrack(index);
      playAudio();
    });
  });
}

function highlightActiveSong() {
  playlistElement.querySelectorAll('.song-card').forEach((card) => {
    card.classList.toggle('active', Number(card.dataset.index) === currentIndex);
  });
}

function filterPlaylist() {
  let filtered = songs;
  if (selectedCategory !== 'All') {
    filtered = filtered.filter((song) => song.category === selectedCategory);
  }
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter((song) =>
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query)
    );
  }
  renderPlaylist(filtered);
}

function renderCategories() {
  categoryList.innerHTML = categories.map((category) => {
    const active = category === selectedCategory ? 'active' : '';
    return `<button class="category-pill ${active}" data-category="${category}">${category}</button>`;
  }).join('');
  categoryList.querySelectorAll('.category-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      selectedCategory = pill.dataset.category;
      renderCategories();
      filterPlaylist();
      showToast(`${selectedCategory} category`);
    });
  });
}

function renderRecent() {
  recentList.innerHTML = recentPlays.slice(0, 4).map((item) => `
    <div class="recent-item">
      <div>
        <strong>${item.title}</strong>
        <div>${item.artist}</div>
      </div>
      <span>${item.time}</span>
    </div>
  `).join('') || '<div class="recent-item">No recent playback yet.</div>';
}

function updateToastNowPlaying(track) {
  if (!track) return;
  showToast(`Now Playing: ${track.title}`);
  const now = new Date();
  recentPlays = recentPlays.filter((item) => item.id !== track.id);
  recentPlays.unshift({
    id: track.id,
    title: track.title,
    artist: track.artist,
    time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });
  localStorage.setItem('musicPlayerRecent', JSON.stringify(recentPlays));
  renderRecent();
}

function toggleFavorite() {
  const track = songs[currentIndex];
  if (favorites.includes(track.id)) {
    favorites = favorites.filter((id) => id !== track.id);
    showToast('Removed from favorites');
  } else {
    favorites.push(track.id);
    showToast('Added to favorites ❤️');
  }
  localStorage.setItem('musicPlayerFavorites', JSON.stringify(favorites));
  favoriteButton.classList.toggle('active', favorites.includes(track.id));
  favoriteButton.textContent = favorites.includes(track.id) ? '❤️ Favorited' : '♡ Favorite';
}

function loadLyrics(track) {
  if (track.lyrics) {
    lyricsContent.textContent = track.lyrics;
    return;
  }
  lyricsContent.textContent = 'Lyrics are unavailable for this track.';
}

function toggleLyricsPanel() {
  lyricsPanel.classList.toggle('hidden');
  lyricsToggle.textContent = lyricsPanel.classList.contains('hidden') ? 'Show Lyrics' : 'Hide Lyrics';
}

function setupKeyboardShortcuts(event) {
  if (event.target.tagName === 'INPUT') return;
  switch (event.key.toLowerCase()) {
    case ' ': event.preventDefault(); togglePlay(); break;
    case 'arrowright': nextTrack(); break;
    case 'arrowleft': prevTrack(); break;
    case 'm': toggleMute(); break;
  }
}

function init() {
  document.documentElement.setAttribute('data-theme', theme);
  updateTheme();
  setVolume(volumeValue);
  repeatButton.textContent = repeatMode === 'one' ? 'Repeat One' : repeatMode === 'all' ? 'Repeat All' : 'No Repeat';
  repeatButton.classList.toggle('active', repeatMode !== 'none');
  shuffleButton.classList.toggle('active', shuffleMode);
  renderCategories();
  renderPlaylist();
  renderRecent();
  loadTrack(Number(localStorage.getItem('musicPlayerLastIndex')) || 0);
  loadLyrics(songs[currentIndex]);
}

playButton.addEventListener('click', togglePlay);
prevButton.addEventListener('click', prevTrack);
nextButton.addEventListener('click', nextTrack);
restartButton.addEventListener('click', restartTrack);
shuffleButton.addEventListener('click', toggleShuffle);
repeatButton.addEventListener('click', cycleRepeat);
favoriteButton.addEventListener('click', toggleFavorite);
muteButton.addEventListener('click', toggleMute);
volumeSlider.addEventListener('input', (event) => {
  volumeValue = Number(event.target.value);
  setVolume(volumeValue);
});
lyricsToggle.addEventListener('click', toggleLyricsPanel);
searchInput.addEventListener('input', (event) => {
  searchQuery = event.target.value;
  filterPlaylist();
});
themeButton.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  updateTheme();
  showToast(`${theme.charAt(0).toUpperCase() + theme.slice(1)} mode`);
});

progressBar.addEventListener('click', seek);
progressBar.addEventListener('mousedown', () => { isSeeking = true; });
document.addEventListener('mouseup', () => { isSeeking = false; });
document.addEventListener('mousemove', (event) => {
  if (isSeeking) seek(event);
});

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', () => {
  durationTimeLabel.textContent = formatTime(audio.duration);
});
audio.addEventListener('ended', () => {
  if (repeatMode === 'one') {
    audio.currentTime = 0;
    playAudio();
  } else if (repeatMode === 'all') {
    nextTrack();
  } else {
    if (shuffleMode) nextTrack(); else if (currentIndex < songs.length - 1) nextTrack(); else pauseAudio();
  }
});
audio.addEventListener('playing', () => {
  equalizer.classList.add('playing');
});
audio.addEventListener('pause', () => {
  equalizer.classList.remove('playing');
});

document.addEventListener('keydown', setupKeyboardShortcuts);

audio.addEventListener('canplay', () => {
  if (audio.src) {
    localStorage.setItem('musicPlayerLastIndex', currentIndex);
    loadLyrics(songs[currentIndex]);
  }
});

init();
