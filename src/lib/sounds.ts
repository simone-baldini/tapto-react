const sounds = {
  tap: new Audio(`${import.meta.env.BASE_URL}tap.mp3`),
  choose: new Audio(`${import.meta.env.BASE_URL}choose.mp3`),
};

export type SoundName = keyof typeof sounds;

export function playSound(name: SoundName) {
  const audio = sounds[name];
  audio.muted = false;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

export function unlockAudio() {
  for (const audio of Object.values(sounds)) {
    audio.muted = true;
    audio
      .play()
      .then(() => {
        if (!audio.muted) return;
        audio.pause();
        audio.currentTime = 0;
        audio.muted = false;
      })
      .catch(() => {
        audio.muted = false;
      });
  }
}
