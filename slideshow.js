const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const slideshowTrack = document.querySelector(".slideshow-track");
const slides = document.querySelectorAll(".slide-item");
const slidesLength = slides.length;

// vi tri mac dinh ban dau
let currentIndex = 0;

// action lui ve sau
prevBtn.addEventListener("click", function () {
  setPosition(-1);
});

// action luot tiep sang phai
nextBtn.addEventListener("click", function () {
  setPosition(1);
});

// set lai vi tri de chuyen sang trai hoac phai,
function setPosition(step) {
  if (!slidesLength) {
    return 0;
  }
  // doan nay giup khi vuot qua, hoac khong nam trong so luong slide se khong bi truot ra ngoai, giup quay nguoc lai vi tri cuoi hoac dau neu nam ngoai vi tri slide
  currentIndex = (currentIndex + step + slidesLength) % slidesLength;

  // hieu ung  de chuyen sang trai hoac phai dua vao action nguoi dung click
  slideshowTrack.style.translate = `${-1 * currentIndex * 100}%`;
}
