// 떨어지는 애니메이션
function drop(el, delay) {
  setTimeout(() => {
    let pos = -100;

    setInterval(() => {
      pos += 2;
      el.style.top = pos + "px";
      el.style.transform = `rotate(${pos}deg)`;

      if (pos > window.innerHeight) {
        pos = -100;
      }
    }, 16);
  }, delay);
}

drop(document.getElementById("fall1"), 0);
drop(document.getElementById("fall2"), 500);
drop(document.getElementById("fall3"), 1000);


// 글자 순서대로 등장
const elements = document.querySelectorAll(".sub, h1, .desc, .drink, button");

elements.forEach((el, index) => {
  setTimeout(() => {
    el.classList.add("show");
  }, index * 500);
});