import { Player } from './player.js';
import { setupSearch, filterSongs } from './search.js';
import { storage } from './storage.js';
import { playlistManager } from './playlist.js';

const songs = [
  {
    id: 1,
    title: 'Tere Naam',
    artist: 'Rahat Fateh Ali Khan',
    album: 'Tere Naam',
    duration: '03:27',
    genre: 'Hindi Romance',
    coverImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    year: 2003,
    lyrics: 'Tere naam se juda na ho sakein hum',
  },
  {
    id: 2,
    title: 'Jawan Title Track',
    artist: 'Anirudh Ravichander',
    album: 'Jawan',
    duration: '03:45',
    genre: 'Hindi Mass',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    year: 2023,
    lyrics: 'Jawan hum jaan se bhi pyaare',
  },
  {
    id: 3,
    title: 'Kabir Singh',
    artist: 'Arijit Singh',
    album: 'Kabir Singh',
    duration: '03:50',
    genre: 'Hindi Melody',
    coverImage: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    year: 2019,
    lyrics: 'Kabir Singh, kabir singh',
  },
  {
    id: 4,
    title: 'Brahmāstra',
    artist: 'Pritam',
    album: 'Brahmāstra',
    duration: '04:02',
    genre: 'Hindi Epic',
    coverImage: 'https://images.unsplash.com/photo-1506152983153-37aace2b3b7e?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    year: 2022,
  },
  {
    id: 5,
    title: 'Dilwale',
    artist: 'Arijit Singh',
    album: 'Dilwale',
    duration: '03:22',
    genre: 'Hindi Romance',
    coverImage: 'https://images.unsplash.com/photo-1519648023493-d82b5f8d7b6d?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1523919044990-ca8d2c5d681b?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    year: 2015,
    lyrics: 'Dilwale dilwale',
  },
  {
    id: 6,
    title: 'Hello Brother',
    artist: 'Karthik',
    album: 'Hello',
    duration: '04:45',
    genre: 'Telugu Groove',
    coverImage: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    year: 2008,
  },
  {
    id: 7,
    title: 'Love Story',
    artist: 'Taylor Swift',
    album: 'Fearless',
    duration: '03:55',
    genre: 'Country Pop',
    coverImage: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    year: 2008,
  },
  {
    id: 8,
    title: 'Sakhiyaan',
    artist: 'Arijit Singh',
    album: 'SOTY',
    duration: '04:30',
    genre: 'Bollywood',
    coverImage: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    year: 2013,
  },
  {
    id: 9,
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    album: 'Divide',
    duration: '03:53',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    year: 2017,
  },
  {
    id: 10,
    title: 'Sunflower',
    artist: 'Post Malone',
    album: 'Hollywoods Bleeding',
    duration: '02:38',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1523919044990-ca8d2c5d681b?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    year: 2018,
  },
  {
    id: 11,
    title: 'Heat Waves',
    artist: 'Glass Animals',
    album: 'Dreamland',
    duration: '03:58',
    genre: 'Indie Pop',
    coverImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    year: 2020,
  },
  {
    id: 12,
    title: 'Bad Guy',
    artist: 'Billie Eilish',
    album: 'When We All Fall Asleep, Where Do We Go?',
    duration: '03:14',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    year: 2019,
  },
  {
    id: 13,
    title: 'Sunflower',
    artist: 'Rex Orange County',
    album: 'Pony',
    duration: '03:44',
    genre: 'Indie',
    coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3',
    year: 2019,
  },
  {
    id: 14,
    title: 'Happier',
    artist: 'Marshmello',
    album: 'Joytime II',
    duration: '03:34',
    genre: 'Dance',
    coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3',
    year: 2018,
  },
  {
    id: 15,
    title: 'Believer',
    artist: 'Imagine Dragons',
    album: 'Evolve',
    duration: '03:24',
    genre: 'Rock',
    coverImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3',
    year: 2017,
  },
  {
    id: 16,
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    duration: '02:54',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3',
    year: 2019,
  },
  {
    id: 17,
    title: 'Dance Monkey',
    artist: 'Tones and I',
    album: 'The Kids Are Coming',
    duration: '03:29',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3',
    year: 2019,
  },
  {
    id: 18,
    title: 'Bad Guy',
    artist: 'Billie Eilish',
    album: 'When We All Fall Asleep, Where Do We Go?',
    duration: '03:14',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3',
    year: 2019,
  },
  {
    id: 19,
    title: 'Peaches',
    artist: 'Justin Bieber',
    album: 'Justice',
    duration: '03:18',
    genre: 'Pop',
    coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-18.mp3',
    year: 2021,
  },
  {
    id: 20,
    title: 'Closer',
    artist: 'The Chainsmokers',
    album: 'Collage',
    duration: '04:04',
    genre: 'EDM',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1523919044990-ca8d2c5d681b?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-19.mp3',
    year: 2016,
  },
  {
    id: 21,
    title: 'Naatu Naatu',
    artist: 'Rahul Sipligunj, Kaala Bhairava',
    album: 'RRR',
    duration: '03:26',
    genre: 'Mass Groove',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-20.mp3',
    year: 2022,
  },
  {
    id: 22,
    title: 'Arabic Kuthu',
    artist: 'Anirudh Ravichander',
    album: 'Beast',
    duration: '03:36',
    genre: 'Tamil Banger',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-21.mp3',
    year: 2022,
  },
  {
    id: 23,
    title: 'Kanneer Poovinte',
    artist: 'Sudeep Kumar',
    album: 'Maanikya',
    duration: '03:58',
    genre: 'Malayalam Melody',
    coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-22.mp3',
    year: 2014,
  },
  {
    id: 24,
    title: 'Kala Chashma',
    artist: 'Amar Arshi, Badshah',
    album: 'Baar Baar Dekho',
    duration: '03:08',
    genre: 'Hindi Party',
    coverImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-23.mp3',
    year: 2016,
  },
  {
    id: 25,
    title: 'Ghungroo',
    artist: 'Arijit Singh, Shilpa Rao',
    album: 'War',
    duration: '03:44',
    genre: 'Hindi Romance',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-24.mp3',
    year: 2019,
  },
  {
    id: 26,
    title: 'Toofan',
    artist: 'B. Ajaneesh Loknath',
    album: 'KGF Chapter 2',
    duration: '03:51',
    genre: 'Kannada Epic',
    coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-25.mp3',
    year: 2022,
  },
  {
    id: 27,
    title: 'Sairat',
    artist: 'Ajay-Atul',
    album: 'Sairat',
    duration: '04:12',
    genre: 'Marathi Feel',
    coverImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-26.mp3',
    year: 2016,
  },
  {
    id: 28,
    title: 'Butta Bomma',
    artist: 'Armaan Malik',
    album: 'Ala Vaikunthapurramuloo',
    duration: '03:42',
    genre: 'Telugu Hit',
    coverImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-27.mp3',
    year: 2020,
  },
  {
    id: 29,
    title: 'Naa Ready',
    artist: 'Anirudh Ravichander',
    album: 'Leo',
    duration: '03:19',
    genre: 'Tamil Mass',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-28.mp3',
    year: 2023,
  },
  {
    id: 30,
    title: 'Srivalli',
    artist: 'Javed Ali, Devi Sri Prasad',
    album: 'Pushpa',
    duration: '03:48',
    genre: 'Telugu Groove',
    coverImage: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80',
    artistImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80',
    audioFile: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-29.mp3',
    year: 2021,
  },
];

const FALLBACK_COVER = 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80';
const FALLBACK_ARTIST = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80';

const movieHeroMap = {
  1: { movieName: 'Tere Naam', heroName: 'Salman Khan', language: 'Hindi' },
  2: { movieName: 'Jawan', heroName: 'Shah Rukh Khan', language: 'Hindi' },
  3: { movieName: 'Kabir Singh', heroName: 'Shahid Kapoor', language: 'Hindi' },
  4: { movieName: 'Brahmāstra', heroName: 'Ranbir Kapoor', language: 'Hindi' },
  5: { movieName: 'Dilwale', heroName: 'Shah Rukh Khan', language: 'Hindi' },
  6: { movieName: 'Hello', heroName: 'Akhil Akkineni', language: 'Telugu' },
  7: { movieName: 'Lover', heroName: 'Taylor Swift', language: 'English' },
  8: { movieName: 'Student of the Year', heroName: 'Varun Dhawan', language: 'Hindi' },
  9: { movieName: 'Divide', heroName: 'Ed Sheeran', language: 'English' },
  10: { movieName: 'Spider-Man', heroName: 'Tom Holland', language: 'English' },
  11: { movieName: 'Dreamland', heroName: 'Glass Animals', language: 'English' },
  12: { movieName: 'Ocean Eyes', heroName: 'Billie Eilish', language: 'English' },
  13: { movieName: 'Pony', heroName: 'Rex Orange County', language: 'English' },
  14: { movieName: 'Joytime', heroName: 'Marshmello', language: 'English' },
  15: { movieName: 'Evolve', heroName: 'Imagine Dragons', language: 'English' },
  16: { movieName: 'Fine Line', heroName: 'Harry Styles', language: 'English' },
  17: { movieName: 'The Kids Are Coming', heroName: 'Tones and I', language: 'English' },
  18: { movieName: 'Ocean Eyes', heroName: 'Billie Eilish', language: 'English' },
  19: { movieName: 'Justice', heroName: 'Justin Bieber', language: 'English' },
  20: { movieName: 'Collage', heroName: 'The Chainsmokers', language: 'English' },
  21: { movieName: 'RRR', heroName: 'Jr NTR & Ram Charan', language: 'Telugu' },
  22: { movieName: 'Beast', heroName: 'Vijay', language: 'Tamil' },
  23: { movieName: 'Maanikya', heroName: 'Dulquer Salmaan', language: 'Malayalam' },
  24: { movieName: 'Baar Baar Dekho', heroName: 'Sidharth Malhotra', language: 'Hindi' },
  25: { movieName: 'War', heroName: 'Hrithik Roshan', language: 'Hindi' },
  26: { movieName: 'KGF Chapter 2', heroName: 'Yash', language: 'Kannada' },
  27: { movieName: 'Sairat', heroName: 'Akash Thosar', language: 'Marathi' },
  28: { movieName: 'Ala Vaikunthapurramuloo', heroName: 'Allu Arjun', language: 'Telugu' },
  29: { movieName: 'Leo', heroName: 'Vijay', language: 'Tamil' },
  30: { movieName: 'Pushpa', heroName: 'Allu Arjun', language: 'Telugu' },
};

const getPlayableAudioUrl = (songId) => {
  const index = ((songId - 1) % 12) + 1;
  return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${index}.mp3`;
};

songs.forEach((song) => {
  const metadata = movieHeroMap[song.id];
  song.movieName = song.movieName || metadata?.movieName || 'Original Mix';
  song.heroName = song.heroName || metadata?.heroName || 'Star Hits';
  song.language = song.language || metadata?.language || 'Hindi';
  song.audioFile = song.audioFile || getPlayableAudioUrl(song.id);
});

let activeMovieFilter = null;
let activeHeroFilter = null;
let activeLanguageFilter = null;

const audioElement = document.getElementById('audio');
const playlistContainer = document.getElementById('songList');
const artistContainer = document.getElementById('artistGrid');
const albumContainer = document.getElementById('albumGrid');
const recentContainer = document.getElementById('recentScroller');
const recommendedContainer = document.getElementById('recommendedGrid');
const searchInput = document.getElementById('mainSearch');
const playFilteredBtn = document.getElementById('playFilteredBtn');
const toast = document.getElementById('toast');
const player = new Player(audioElement, {
  updateTrack(track) {
    document.getElementById('playerCover').src = track.coverImage;
    document.getElementById('playerTitle').textContent = track.title;
    document.getElementById('playerArtist').textContent = track.artist;
    // lyrics handling: set content and toggle lyrics button
    const lyricsBtn = document.getElementById('lyricsBtn');
    const lyricsContent = document.getElementById('lyricsContent');
    if (track.lyrics) {
      if (lyricsBtn) lyricsBtn.style.display = 'inline-grid';
      if (lyricsContent) lyricsContent.textContent = track.lyrics;
    } else {
      if (lyricsBtn) lyricsBtn.style.display = 'none';
      if (lyricsContent) lyricsContent.textContent = '';
    }
  },
  togglePlay(isPlaying) {
    const icon = document.getElementById('playPauseBtn');
    icon.textContent = isPlaying ? '⏸' : '▶';
  },
  setVolume(value) {
    document.getElementById('volumeSlider').value = value;
  },
  setRepeatMode(mode) {
    document.getElementById('repeatBtn').textContent = mode === 'one' ? '1' : mode === 'all' ? '↻' : '∞';
  },
  toggleShuffle(shuffle) {
    document.getElementById('shuffleBtn').classList.toggle('active', shuffle);
  },
  updateProgress(current, duration) {
    document.getElementById('currentTime').textContent = formatTime(current);
    document.getElementById('durationTime').textContent = formatTime(duration);
    const percent = duration ? (current / duration) * 100 : 0;
    document.getElementById('progressFill').style.width = `${percent}%`;
    document.getElementById('progressHandle').style.left = `${percent}%`;
  },
  showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  },
});

player.setQueue(songs);
player.loadTrack(0);

// Lyrics modal controls
const lyricsBtnEl = document.getElementById('lyricsBtn');
const lyricsModal = document.getElementById('lyricsModal');
const lyricsClose = document.getElementById('lyricsClose');
if (lyricsBtnEl && lyricsModal) {
  lyricsBtnEl.addEventListener('click', () => {
    const current = player.queue[player.currentIndex];
    const content = (current && current.lyrics) || 'No lyrics available';
    const lyricsArea = document.getElementById('lyricsContent');
    if (lyricsArea) lyricsArea.textContent = content;
    lyricsModal.classList.remove('hide');
  });
  lyricsClose.addEventListener('click', () => lyricsModal.classList.add('hide'));
  lyricsModal.addEventListener('click', (e) => {
    if (e.target === lyricsModal) lyricsModal.classList.add('hide');
  });
}

function formatTime(value) {
  const minutes = Math.floor(value / 60) || 0;
  const seconds = Math.floor(value % 60) || 0;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function getVisibleSongs() {
  return songs.filter((song) => {
    const matchesMovie = !activeMovieFilter || song.movieName === activeMovieFilter;
    const matchesHero = !activeHeroFilter || song.heroName === activeHeroFilter;
    const matchesLanguage = !activeLanguageFilter || song.language === activeLanguageFilter;
    return matchesMovie && matchesHero && matchesLanguage;
  });
}

function applyFilters(query = searchInput.value.trim()) {
  const visibleSongs = getVisibleSongs();
  const results = filterSongs(visibleSongs, query);
  const queue = results.length ? results : visibleSongs;
  player.setQueue(queue);
  renderSongs(results);
  renderMovieHeroFilters();
  const activeLabel = document.getElementById('activeFilterLabel');
  if (activeLabel) {
    const parts = [];
    if (activeLanguageFilter) parts.push(`Language: ${activeLanguageFilter}`);
    if (activeMovieFilter) parts.push(`Movie: ${activeMovieFilter}`);
    if (activeHeroFilter) parts.push(`Hero: ${activeHeroFilter}`);
    activeLabel.textContent = parts.length ? `Showing ${parts.join(' • ')}` : 'Showing all songs';
  }
}

function renderMovieHeroFilters() {
  const languageContainer = document.getElementById('languageFilters');
  const movieContainer = document.getElementById('movieFilters');
  const heroContainer = document.getElementById('heroFilters');
  if (!languageContainer || !movieContainer || !heroContainer) return;

  const languages = [...new Set(songs.map((song) => song.language).filter(Boolean))];
  const movies = [...new Set(songs.map((song) => song.movieName).filter(Boolean))];
  const heroes = [...new Set(songs.map((song) => song.heroName).filter(Boolean))];
  const buildButtons = (items, type, currentValue) => {
    const allLabel = type === 'language' ? 'All Languages' : type === 'movie' ? 'All Movies' : 'All Heroes';
    const buttons = [allLabel, ...items];
    return buttons
      .map((item) => {
        const value = item === allLabel ? '' : item;
        const isActive = (!currentValue && item === allLabel) || value === currentValue;
        return `<button class="filter-chip ${isActive ? 'active' : ''}" data-filter-type="${type}" data-value="${value}">${item}</button>`;
      })
      .join('');
  };

  languageContainer.innerHTML = buildButtons(languages, 'language', activeLanguageFilter);
  movieContainer.innerHTML = buildButtons(movies, 'movie', activeMovieFilter);
  heroContainer.innerHTML = buildButtons(heroes, 'hero', activeHeroFilter);

  const playSelection = (results) => {
    if (!results.length) return;
    player.setQueue(results);
    player.loadTrack(0);
    player.play();
  };

  languageContainer.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLanguageFilter = btn.dataset.value || null;
      const results = filterSongs(getVisibleSongs(), searchInput.value.trim());
      applyFilters();
      playSelection(results);
    });
  });

  movieContainer.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMovieFilter = btn.dataset.value || null;
      const results = filterSongs(getVisibleSongs(), searchInput.value.trim());
      applyFilters();
      playSelection(results);
    });
  });

  heroContainer.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeHeroFilter = btn.dataset.value || null;
      const results = filterSongs(getVisibleSongs(), searchInput.value.trim());
      applyFilters();
      playSelection(results);
    });
  });
}

function renderSongs(songList) {
  const favorites = storage.get('musicPlayerFavorites', []);
  playlistContainer.innerHTML = songList
    .map((song) => {
      const isFav = favorites.find((f) => f.id === song.id);
      return `
      <div class="song-card" data-id="${song.id}">
        <div class="song-cover"><img src="${song.coverImage || FALLBACK_COVER}" alt="${song.title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_COVER}'" /></div>
        <div class="song-body">
          <strong class="song-title">${song.title}</strong>
          <span class="song-meta">${song.artist} • ${song.album}</span>
          <span class="song-extra">${song.language} • ${song.movieName} • ${song.heroName}</span>
        </div>
        <div class="song-controls">
          <div class="action-buttons">
            <button class="icon-btn fav-btn" title="Favorite" aria-label="Favorite">${isFav ? '❤️' : '♡'}</button>
            <button class="icon-btn add-playlist-btn" title="Add to playlist" aria-label="Add to playlist">＋</button>
          </div>
          <div class="song-meta">${song.duration}</div>
        </div>
      </div>
    `;
    })
    .join('');

  // Click behavior: play or control buttons
  playlistContainer.querySelectorAll('.song-card').forEach((card) => {
    const id = Number(card.dataset.id);
    card.addEventListener('click', (e) => {
      // ignore clicks on control buttons
      if (e.target.closest('.action-buttons')) return;
      const queue = Array.isArray(songList) && songList.length ? songList : songs;
      const index = queue.findIndex((song) => song.id === id);
      if (index < 0) return;
      player.setQueue(queue);
      player.loadTrack(index);
      player.play();
    });

    const favBtn = card.querySelector('.fav-btn');
    favBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      toggleFavorite(id, favBtn);
    });

    const addBtn = card.querySelector('.add-playlist-btn');
    addBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      openAddToPlaylistMenu(id);
    });
  });
}

function toggleFavorite(songId, btnEl) {
  const favs = storage.get('musicPlayerFavorites', []);
  const existing = favs.find((s) => s.id === songId);
  if (existing) {
    const updated = favs.filter((s) => s.id !== songId);
    storage.set('musicPlayerFavorites', updated);
    btnEl.textContent = '♡';
    player.ui.showToast('Removed from favorites');
  } else {
    const song = songs.find((s) => s.id === songId);
    storage.set('musicPlayerFavorites', [...favs, song]);
    btnEl.textContent = '❤️';
    player.ui.showToast('Added to favorites');
  }
  refreshFavorites();
}

function openAddToPlaylistMenu(songId) {
  // open in-page playlist modal
  const modal = document.getElementById('playlistModal');
  const listNode = document.getElementById('playlistListModal');
  if (!modal || !listNode) return;
  const lists = playlistManager.getPlaylists();
  listNode.innerHTML = lists.length
    ? lists
        .map((p) => `<div class="playlist-item" data-id="${p.id}"><span>${p.title} (${p.songs.length})</span><button class="secondary-button select-playlist">Add</button></div>`)
        .join('')
    : '<div class="playlist-item">No playlists yet</div>';

  // attach handlers
  listNode.querySelectorAll('.playlist-item').forEach((item) => {
    const id = Number(item.dataset.id);
    const btn = item.querySelector('.select-playlist');
    if (btn) {
      btn.addEventListener('click', () => {
        const updated = playlistManager.addSong(lists, id, songs.find((s) => s.id === songId));
        playlistManager.savePlaylists(updated);
        player.ui.showToast('Added to playlist');
        renderPlaylists();
        modal.classList.add('hide');
      });
    }
  });

  // store pending song id for create flow
  modal.dataset.pendingSong = songId;
  modal.classList.remove('hide');
}

function createPlaylistAndAdd(songId) {
  const title = prompt('Enter playlist name:');
  if (!title) return;
  const lists = playlistManager.getPlaylists();
  const created = playlistManager.addPlaylist(lists, title);
  const newLists = created.map((p) => p);
  // add song to last created playlist
  const last = created[created.length - 1];
  const withSong = playlistManager.addSong(created, last.id, songs.find((s) => s.id === songId));
  playlistManager.savePlaylists(withSong);
  renderPlaylists();
}

// Playlist modal controls: close and create
const playlistModalEl = document.getElementById('playlistModal');
const playlistCloseEl = document.getElementById('playlistClose');
const createPlaylistModalBtn = document.getElementById('createPlaylistModalBtn');
const newPlaylistNameInput = document.getElementById('newPlaylistName');
if (playlistModalEl) {
  if (playlistCloseEl) playlistCloseEl.addEventListener('click', () => playlistModalEl.classList.add('hide'));
  playlistModalEl.addEventListener('click', (e) => {
    if (e.target === playlistModalEl) playlistModalEl.classList.add('hide');
  });
}
if (createPlaylistModalBtn && newPlaylistNameInput) {
  createPlaylistModalBtn.addEventListener('click', () => {
    const title = newPlaylistNameInput.value && newPlaylistNameInput.value.trim();
    const pending = Number(playlistModalEl && playlistModalEl.dataset.pendingSong);
    if (!title) return alert('Enter a playlist name');
    const lists = playlistManager.getPlaylists();
    const created = playlistManager.addPlaylist(lists, title);
    const last = created[created.length - 1];
    const withSong = playlistManager.addSong(created, last.id, songs.find((s) => s.id === pending));
    playlistManager.savePlaylists(withSong);
    renderPlaylists();
    playlistModalEl.classList.add('hide');
    newPlaylistNameInput.value = '';
  });
}

function renderPlaylists() {
  const node = document.getElementById('playlistList');
  if (!node) return;
  const lists = playlistManager.getPlaylists();
  node.innerHTML = lists
    .map((pl) => `
      <div class="playlist-card" data-id="${pl.id}">
        <div class="playlist-head">
          <strong>${pl.title}</strong>
          <div class="playlist-actions">
            <button class="secondary-button open-playlist">Open</button>
            <button class="secondary-button remove-playlist">Delete</button>
          </div>
        </div>
        <div class="playlist-count">${pl.songs.length} songs</div>
      </div>
    `)
    .join('');

  node.querySelectorAll('.playlist-card').forEach((card) => {
    const id = Number(card.dataset.id);
    card.querySelector('.open-playlist').addEventListener('click', () => {
      const lists = playlistManager.getPlaylists();
      const pl = lists.find((p) => p.id === id);
      if (!pl) return;
      // render playlist songs in library view for simplicity
      const libraryList = document.getElementById('libraryList');
      libraryList.innerHTML = pl.songs
        .map(
          (s) => `
        <div class="song-card" data-id="${s.id}">
          <div class="song-cover"><img src="${s.coverImage || FALLBACK_COVER}" alt="${s.title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_COVER}'" /></div>
          <div class="song-body">
            <strong class="song-title">${s.title}</strong>
            <span class="song-meta">${s.artist}</span>
          </div>
          <div class="song-controls">
            <div class="action-buttons">
              <button class="icon-btn remove-from-playlist" data-playlist="${pl.id}">−</button>
            </div>
            <div class="song-meta">${s.duration || '00:00'}</div>
          </div>
        </div>
      `
        )
        .join('');
      // attach remove handlers
      libraryList.querySelectorAll('.remove-from-playlist').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const pid = Number(btn.dataset.playlist);
          const sid = Number(btn.closest('.song-card').dataset.id);
          const lists = playlistManager.getPlaylists();
          const updated = playlistManager.removeSong(lists, pid, sid);
          playlistManager.savePlaylists(updated);
          renderPlaylists();
          // refresh view
          const plUpdated = playlistManager.getPlaylists().find((p) => p.id === pid) || { songs: [] };
          refreshLibrary();
        });
      });
      document.querySelectorAll('.nav-link').forEach((n) => n.classList.remove('active'));
      document.querySelector('[data-view="playlists"]').classList.add('active');
      document.getElementById('viewLibrary').classList.remove('hide');
      document.getElementById('viewPlaylists').classList.add('hide');
    });

    card.querySelector('.remove-playlist').addEventListener('click', () => {
      if (!confirm('Delete this playlist?')) return;
      const lists = playlistManager.getPlaylists();
      const updated = playlistManager.removePlaylist(lists, id);
      playlistManager.savePlaylists(updated);
      renderPlaylists();
    });
  });
}

function renderArtists() {
  const uniqueArtists = [...new Map(songs.map((song) => [song.artist, song])).values()].slice(0, 8);
  artistContainer.innerHTML = uniqueArtists
    .map(
      (artist) => `
      <div class="artist-card">
        <div class="artist-avatar"><img src="${artist.artistImage || FALLBACK_ARTIST}" alt="${artist.artist}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_ARTIST}'" /></div>
        <div class="artist-info">
          <strong class="artist-name">${artist.artist}</strong>
          <span class="artist-listeners">${Math.floor(Math.random() * 90 + 10)}M monthly listeners</span>
        </div>
        <div class="artist-cta"><button aria-label="Play ${artist.artist}">▶</button></div>
      </div>
    `
    )
    .join('');
}

function renderAlbums() {
  const albums = [...new Map(songs.map((song) => [song.album, song])).values()].slice(0, 8);
  albumContainer.innerHTML = albums
    .map(
      (album) => `
      <div class="album-card">
        <div class="album-cover"><img src="${album.coverImage || FALLBACK_COVER}" alt="${album.album}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_COVER}'" /></div>
        <div class="album-info">
          <strong class="album-name">${album.album}</strong>
          <span class="album-meta">${album.artist} • ${album.year}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function renderRecent() {
  const recent = songs.slice(0, 6);
  recentContainer.innerHTML = recent
    .map(
      (song) => `
      <div class="recent-card">
        <div class="recent-visual"><img src="${song.coverImage || FALLBACK_COVER}" alt="${song.title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_COVER}'" /></div>
        <div class="recent-card-body">
          <strong>${song.title}</strong>
          <small>${song.artist}</small>
        </div>
      </div>
    `
    )
    .join('');
}

function renderRecommended() {
  const recommended = songs.slice(0, 6);
  recommendedContainer.innerHTML = recommended
    .map(
      (song) => `
      <div class="recommended-card">
        <div class="recommended-cover"><img src="${song.coverImage || FALLBACK_COVER}" alt="${song.title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_COVER}'" /></div>
        <div class="recommended-body">
          <strong class="recommended-title">${song.title}</strong>
          <span class="recommended-meta">${song.artist} • ${song.genre}</span>
        </div>
        <div class="recommended-actions"><button aria-label="Play ${song.title}">▶</button></div>
      </div>
    `
    )
    .join('');
}

renderSongs(songs);
renderArtists();
renderAlbums();
renderRecent();
renderRecommended();
renderMovieHeroFilters();

if (playFilteredBtn) {
  playFilteredBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    const visibleSongs = getVisibleSongs();
    const results = filterSongs(visibleSongs, query);
    if (!results.length) {
      player.ui.showToast('No matching songs found');
      return;
    }
    player.setQueue(results);
    player.loadTrack(0);
    player.play();
  });
}

setupSearch(searchInput, (query) => {
  applyFilters(query);
});

// Navigation and view handling
document.querySelectorAll('.nav-link').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.nav-link').forEach((n) => n.classList.remove('active'));
    btn.classList.add('active');
    const view = btn.dataset.view || 'home';
    document.querySelectorAll('#viewHome, #viewLibrary, #viewPlaylists, #viewFavorites, #viewRecent, #viewSettings').forEach((el) => el.classList.add('hide'));
    const target = document.getElementById(`view${view.charAt(0).toUpperCase() + view.slice(1)}`);
    if (target) target.classList.remove('hide');
  });
});

// Upload handling
const uploadBtn = document.getElementById('uploadButton');
const uploadInput = document.getElementById('uploadInput');
if (uploadBtn && uploadInput) {
  uploadBtn.addEventListener('click', () => uploadInput.click());
  uploadInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const tempAudio = new Audio();
    tempAudio.src = url;
    tempAudio.addEventListener('loadedmetadata', () => {
      const newSong = {
        id: Date.now(),
        title: file.name.replace(/\.[^/.]+$/, ''),
        artist: 'Local Upload',
        album: 'Uploads',
        duration: formatTime(Math.floor(tempAudio.duration)),
        genre: 'Uploaded',
        coverImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
        artistImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
        audioFile: url,
        year: new Date().getFullYear(),
      };
      songs.unshift(newSong);
      renderSongs(songs);
      renderRecent();
      storage.set('musicPlayerUploads', storage.get('musicPlayerUploads', []).concat(newSong));
      player.setQueue(songs);
      player.loadTrack(0);
      player.play();
    });
  });
}

// Populate library and favorites views
function refreshLibrary() {
  const libraryList = document.getElementById('libraryList');
  if (!libraryList) return;
  libraryList.innerHTML = songs
    .map(
      (s) => `
      <div class="song-card" data-id="${s.id}">
        <div class="song-cover"><img src="${s.coverImage || FALLBACK_COVER}" alt="${s.title}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_COVER}'" /></div>
        <div class="song-body">
          <strong class="song-title">${s.title}</strong>
          <span class="song-meta">${s.artist} • ${s.album}</span>
        </div>
        <div class="song-meta">${s.duration}</div>
      </div>
    `
    )
    .join('');

  libraryList.querySelectorAll('.song-card').forEach((card) => {
    card.addEventListener('click', () => {
      const songId = Number(card.dataset.id);
      const index = songs.findIndex((song) => song.id === songId);
      player.loadTrack(index);
      player.play();
    });
  });
}

function refreshFavorites() {
  const favList = document.getElementById('favoritesList');
  if (!favList) return;
  const favs = storage.get('musicPlayerFavorites', []);
  favList.innerHTML = favs
    .map((s) => `
      <div class="song-card">
        <div class="song-cover"><img src="${s.coverImage}" alt="${s.title}" loading="lazy" /></div>
        <div class="song-body">
          <strong class="song-title">${s.title}</strong>
          <span class="song-meta">${s.artist}</span>
        </div>
        <div class="song-meta">${s.duration || '00:00'}</div>
      </div>
    `)
    .join('');
}

const libRefreshBtn = document.getElementById('libraryRefresh');
if (libRefreshBtn) libRefreshBtn.addEventListener('click', () => refreshLibrary());
const heroPlayBtn = document.getElementById('heroPlay');
if (heroPlayBtn) heroPlayBtn.addEventListener('click', () => {
  player.setQueue(songs);
  player.loadTrack(0);
  player.play();
});

// New playlist creation
const newPlaylistBtnEl = document.getElementById('newPlaylistBtn');
if (newPlaylistBtnEl) {
  newPlaylistBtnEl.addEventListener('click', () => {
    const title = prompt('Playlist name:');
    if (!title) return;
    const lists = playlistManager.getPlaylists();
    const created = playlistManager.addPlaylist(lists, title);
    playlistManager.savePlaylists(created);
    renderPlaylists();
  });
}

// Initialize library/favorites/playlists on load
renderPlaylists();
refreshLibrary();
refreshFavorites();

const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const volumeSlider = document.getElementById('volumeSlider');
const muteBtn = document.getElementById('muteBtn');
const progressBar = document.getElementById('progressBar');

playPauseBtn.addEventListener('click', () => player.togglePlay());
prevBtn.addEventListener('click', () => player.previous());
nextBtn.addEventListener('click', () => player.next());
shuffleBtn.addEventListener('click', () => {
  player.toggleShuffle(!player.shuffle);
  shuffleBtn.classList.toggle('active', player.shuffle);
});
repeatBtn.addEventListener('click', () => {
  const modes = ['all', 'one', 'none'];
  const nextMode = modes[(modes.indexOf(player.repeatMode) + 1) % modes.length];
  player.setRepeatMode(nextMode);
  player.ui.setRepeatMode(nextMode);
});
volumeSlider.addEventListener('input', (event) => {
  player.setVolume(Number(event.target.value));
});
muteBtn.addEventListener('click', () => player.toggleMute());

progressBar.addEventListener('click', (event) => {
  const rect = progressBar.getBoundingClientRect();
  const percent = (event.clientX - rect.left) / rect.width;
  player.seek(percent);
});

window.player = player;
