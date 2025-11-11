const cards = document.querySelectorAll('.playlist-card');
const playBtn = document.getElementById('play');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const progress = document.getElementById('progress');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const trackImg = document.getElementById('track-img');

let currentIndex = 0;
let audio = new Audio();
let playing = false;

const playlists = Array.from(cards).map(card => ({
  src: card.dataset.song,
  title: card.dataset.title,
  artist: card.dataset.artist,
  img: card.dataset.img
}));

cards.forEach((card, index) => {
  card.addEventListener('click', () => {
    playSong(index);
  });
});

function playSong(index) {
  const song = playlists[index];
  if (!song) return;
  audio.src = song.src;
  trackTitle.textContent = song.title;
  trackArtist.textContent = song.artist;
  trackImg.src = song.img;
  audio.play();
  playing = true;
  playBtn.innerHTML = '&#10073;&#10073;';
  currentIndex = index;
}

playBtn.addEventListener('click', () => {
  if (!audio.src) playSong(0);
  else if (playing) {
    audio.pause();
    playBtn.innerHTML = '&#9654;';
    playing = false;
  } else {
    audio.play();
    playBtn.innerHTML = '&#10073;&#10073;';
    playing = true;
  }
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % playlists.length;
  playSong(currentIndex);
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + playlists.length) % playlists.length;
  playSong(currentIndex);
});

audio.addEventListener('timeupdate', () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

progress.addEventListener('input', () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});
