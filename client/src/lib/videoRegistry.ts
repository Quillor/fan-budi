/**
 * Global singleton that ensures only one video element plays at a time
 * across the entire app — feed cards and the VideoFeedModal.
 */
let _currentVideo: HTMLVideoElement | null = null;

export function registerVideoPlay(el: HTMLVideoElement): void {
  if (_currentVideo && _currentVideo !== el) {
    _currentVideo.pause();
  }
  _currentVideo = el;
}

export function unregisterVideo(el: HTMLVideoElement): void {
  if (_currentVideo === el) _currentVideo = null;
}
