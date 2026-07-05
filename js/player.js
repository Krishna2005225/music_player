import { storage } from './storage.js';

export class Player {
  constructor(audioEl, ui) {
    this.audioEl = audioEl;
    this.ui = ui;
    this.queue = [];
    this.currentIndex = 0;
    this.repeatMode = storage.get('musicPlayerRepeat', 'all');
    this.shuffle = storage.get('musicPlayerShuffle', false);
    this.volume = storage.get('musicPlayerVolume', 80);
    this.favorites = storage.get('musicPlayerFavorites', []);
    this.lastTime = storage.get('musicPlayerTime', 0);
    this.isPlaying = false;
    this.isSeeking = false;
    this.init();
  }

  init() {
    this.audioEl.volume = this.volume / 100;
    this.audioEl.currentTime = this.lastTime;
    this.ui.setVolume(this.volume);
    this.ui.setRepeatMode(this.repeatMode);
    this.ui.toggleShuffle(this.shuffle);
    this.attachEvents();
  }

  attachEvents() {
    this.audioEl.addEventListener('timeupdate', () => {
      if (!this.isSeeking) {
        this.ui.updateProgress(this.audioEl.currentTime, this.audioEl.duration);
      }
    });

    this.audioEl.addEventListener('loadedmetadata', () => {
      this.ui.updateProgress(this.audioEl.currentTime, this.audioEl.duration);
    });

    this.audioEl.addEventListener('ended', () => {
      this.handleEnd();
    });
  }

  setQueue(queue) {
    this.queue = [...queue];
  }

  loadTrack(index) {
    this.currentIndex = index;
    const track = this.queue[this.currentIndex];
    if (!track) return;
    this.audioEl.src = track.audioFile;
    this.audioEl.currentTime = storage.get('musicPlayerTime', 0);
    storage.set('musicPlayerLastIndex', this.currentIndex);
    this.ui.updateTrack(track, this.isPlaying);
  }

  play() {
    if (!this.audioEl.src) {
      this.loadTrack(this.currentIndex);
    }
    this.audioEl.play();
    this.isPlaying = true;
    this.ui.togglePlay(true);
    this.ui.showToast(`Playing ${this.queue[this.currentIndex].title}`);
  }

  pause() {
    this.audioEl.pause();
    this.isPlaying = false;
    this.ui.togglePlay(false);
  }

  togglePlay() {
    if (this.isPlaying) this.pause(); else this.play();
  }

  next() {
    if (this.shuffle) {
      this.currentIndex = Math.floor(Math.random() * this.queue.length);
    } else {
      this.currentIndex = (this.currentIndex + 1) % this.queue.length;
    }
    this.loadTrack(this.currentIndex);
    this.play();
  }

  previous() {
    if (this.audioEl.currentTime > 5) {
      this.audioEl.currentTime = 0;
    } else {
      this.currentIndex = (this.currentIndex - 1 + this.queue.length) % this.queue.length;
      this.loadTrack(this.currentIndex);
      this.play();
    }
  }

  setVolume(value) {
    this.volume = value;
    this.audioEl.volume = value / 100;
    storage.set('musicPlayerVolume', value);
  }

  toggleMute() {
    this.audioEl.muted = !this.audioEl.muted;
  }

  seek(percentage) {
    if (this.audioEl.duration) {
      this.audioEl.currentTime = percentage * this.audioEl.duration;
      storage.set('musicPlayerTime', this.audioEl.currentTime);
      this.ui.updateProgress(this.audioEl.currentTime, this.audioEl.duration);
    }
  }

  toggleShuffle(value) {
    this.shuffle = value;
    storage.set('musicPlayerShuffle', value);
  }

  setRepeatMode(mode) {
    this.repeatMode = mode;
    storage.set('musicPlayerRepeat', mode);
  }

  handleEnd() {
    if (this.repeatMode === 'one') {
      this.audioEl.currentTime = 0;
      this.play();
      return;
    }
    if (this.repeatMode === 'all') {
      this.next();
      return;
    }
    if (this.currentIndex < this.queue.length - 1) {
      this.next();
      return;
    }
    this.pause();
  }
}
