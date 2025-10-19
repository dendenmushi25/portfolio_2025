const banners = document.querySelectorAll('.banner__container');

banners.forEach(banner => {
  const speed = 1; // tốc độ px mỗi frame
  const gap = 20; // khoảng cách giữa ảnh, trùng với CSS
  const parent = banner.parentElement;

  // Tạo wrapper track chứa 2 danh sách
  const track = document.createElement('div');
  track.style.display = 'flex';
  track.style.willChange = 'transform';
  track.style.gap = `${gap}px`;

  // Clone để nối vô hạn
  const clone = banner.cloneNode(true);
  track.appendChild(banner);
  track.appendChild(clone);
  parent.appendChild(track);

  let x = 0;
  let totalWidth = banner.scrollWidth + gap; // cộng khoảng cách

  function animate() {
    x -= speed;
    if (x <= -totalWidth) x = 0; // reset khi hết 1 lượt
    track.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});
