const tvContainer = document.querySelector('.end__tv-content');
const tvVideo = document.querySelector('.end__tv-filter');
const returnButton = document.querySelector('.end__tv-button');

tvContainer.addEventListener('mouseenter', () => {
  tvVideo.currentTime = 0;
  tvVideo.play();
});

tvContainer.addEventListener('mouseleave', () => {
  tvVideo.pause();
  tvVideo.currentTime = 0;
});

returnButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // cuộn mượt về đầu trang
  });
});
