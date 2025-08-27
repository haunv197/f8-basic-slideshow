const slideshow = document.querySelector(".slideshow");
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const slideshowTrack = document.querySelector(".slideshow-track");
const slides = Array.from(document.querySelectorAll(".slide-item"));
const slideshowPagination = document.querySelector(".slideshow-pagination");

const originSlidesArr = slides.slice();

const firstSlide = slides[0].cloneNode(true);
const lastSlide = slides.at(-1).cloneNode(true);

const originSlides = originSlidesArr.length;

slides.unshift(firstSlide);
slides.push(lastSlide);

slideshowTrack.append(slides[0]);
slideshowTrack.prepend(slides.at(-1));

const slidesLength = slides.length;

let autoplayId;

// vi tri mac dinh ban dau
let currentIndex = 1;
let canClick = true;

function renderDot() {
  if (originSlides === 0) {
    return;
  }
  const pagination = originSlidesArr
    .map((item, index) => {
      return `<li class="pagination-item ${index == 0 ? "active" : ""}" value=${
        index + 1
      }> </li>`;
    })
    .join("");

  slideshowPagination.innerHTML = pagination;
}

// tinh current index
function calNewIndex(step) {
  // doan nay giup khi vuot qua, hoac khong nam trong so luong slide se khong bi truot ra ngoai, giup quay nguoc lai vi tri cuoi hoac dau neu nam ngoai vi tri slide
  currentIndex = (currentIndex + step + slidesLength) % slidesLength;
}

// set lai vi tri de chuyen sang trai hoac phai,
function setPosition(instant = false) {
  if (!slidesLength) {
    return 0;
  }
  slideshowTrack.style.transition = instant ? "none" : "0.5s";
  slideshowTrack.style.translate = `${-1 * currentIndex * 100}%`;

  // hieu ung  de chuyen sang trai hoac phai dua vao action nguoi dung click
  slideshowTrack.addEventListener("transitionend", function () {
    if (currentIndex > originSlides) {
      slideshowTrack.style.transition = "none";
      currentIndex = 1;
      slideshowTrack.style.translate = `${-1 * currentIndex * 100}%`;
    }
    if (currentIndex === 0) {
      slideshowTrack.style.transition = "none";
      currentIndex = originSlides;
      slideshowTrack.style.translate = `${-1 * currentIndex * 100}%`;
    }
    canClick = true;
  });
}

function activePaginationItem() {
  let index = currentIndex;
  const paginationItems = document.querySelectorAll(".pagination-item");

  paginationItems.forEach((item) => {
    item.classList.remove("active");
  });

  if (index > originSlides) {
    index %= originSlides;
  }
  if (index === 0) {
    index = originSlides;
  }

  paginationItems[index - 1].classList.add("active");
}

function enableAutoPlay() {
  autoplayId = setInterval(() => {
    canClick = false;
    calNewIndex(1);
    setPosition();
    activePaginationItem();
  }, [5000]);
}

function disabledAutoPlay() {
  clearInterval(autoplayId);
}

renderDot();

setPosition(true);

// click active pagination item

const paginationItems = document.querySelectorAll(".pagination-item");
paginationItems.forEach((item) => {
  item.addEventListener("click", function (e) {
    if (!canClick) {
      return;
    }
    paginationItems.forEach((item) => {
      item.classList.remove("active");
    });

    item.classList.add("active");
    currentIndex = +item.getAttribute("value");
    setPosition();
  });
});

// action lui ve sau
prevBtn.addEventListener("click", function () {
  if (!canClick) {
    return;
  }
  canClick = false;

  calNewIndex(-1);
  setPosition();
  activePaginationItem();
});

// action luot tiep sang phai
nextBtn.addEventListener("click", function () {
  if (!canClick) {
    return;
  }
  canClick = false;

  calNewIndex(1);
  setPosition();
  activePaginationItem();
});

enableAutoPlay();

slideshow.addEventListener("mouseenter", function () {
  disabledAutoPlay();
});

slideshow.addEventListener("mouseleave", function () {
  enableAutoPlay();
});
