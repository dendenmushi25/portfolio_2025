class TVSlideshow {
  constructor(container) {
    this.container = container;
    this.images = container.querySelectorAll('.visual');
    this.video = container.querySelector('.tv-filter');
    this.index = 0;
    this.interval = null;
    this.init();
  }

  showNext() {
    this.images[this.index].classList.remove('active');
    this.index = (this.index + 1) % this.images.length;
    this.images[this.index].classList.add('active');
  }

  start() {
    if (!this.interval) {
      this.interval = setInterval(() => this.showNext(), 1000); // Tốc độ
      if (this.video) {
        this.video.play().catch(() => { }); 
      }
    }
  }

  stop() {
    clearInterval(this.interval);
    this.interval = null;
    this.images.forEach(img => img.classList.remove('active'));
    this.index = 0;
    this.images[this.index].classList.add('active');
    if (this.video) {
      this.video.pause();
      this.video.currentTime = 0;
    }
  }

  init() {
    this.images[this.index].classList.add('active');
    this.container.addEventListener('mouseenter', () => this.start());
    this.container.addEventListener('mouseleave', () => this.stop());
  }
}

document.querySelectorAll('.tv-slideshow-container').forEach(container => {
  new TVSlideshow(container);
});


