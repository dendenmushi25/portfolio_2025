let menu = document.querySelector(".header__navigation--mobile");
let openButton = document.querySelector(".header__menu--mobile");
let closeButton = document.querySelector(".header__close-button--mobile");
let itemSubNavMobile = document.querySelectorAll(".header__sub-navigation-item--mobile");
let itemNavMobile = document.querySelectorAll(".header__navigation-item--mobile");

openButton.addEventListener("click", () => {
  menu.classList.add("active");
});

closeButton.addEventListener("click", () => {
  menu.classList.remove("active");
});

itemSubNavMobile.forEach((item) => {
  item.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});

itemNavMobile.forEach((item) => {
  item.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});
