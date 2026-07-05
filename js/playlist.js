import { storage } from './storage.js';

export const playlistManager = {
  getPlaylists() {
    return storage.get('musicPlayerPlaylists', []);
  },
  savePlaylists(playlists) {
    storage.set('musicPlayerPlaylists', playlists);
  },
  addPlaylist(playlists, title) {
    const playlist = { id: Date.now(), title, songs: [] };
    return [...playlists, playlist];
  },
  removePlaylist(playlists, playlistId) {
    return playlists.filter((playlist) => playlist.id !== playlistId);
  },
  addSong(playlists, playlistId, song) {
    return playlists.map((playlist) => {
      if (playlist.id === playlistId) {
        return {
          ...playlist,
          songs: [...playlist.songs, song],
        };
      }
      return playlist;
    });
  },
  removeSong(playlists, playlistId, songId) {
    return playlists.map((playlist) => {
      if (playlist.id === playlistId) {
        return {
          ...playlist,
          songs: playlist.songs.filter((item) => item.id !== songId),
        };
      }
      return playlist;
    });
  },
};
