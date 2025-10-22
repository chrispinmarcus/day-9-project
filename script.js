const sounds = ['applause', 'boo', 'gasp', 'tada', 'victory', 'wrong'];
const buttons = document.getElementById('buttons');

sounds.forEach(sound => {
  const btn = document.createElement('button');
  btn.innerText = sound;
  btn.classList.add('btn');

  btn.addEventListener('click', () => {
    stopSounds();
    document.getElementById(sound).play();
  });

  buttons.appendChild(btn);
});

function stopSounds() {
  sounds.forEach(sound => {
    const song = document.getElementById(sound);
    song.pause();
    song.currentTime = 0;
  });
}
