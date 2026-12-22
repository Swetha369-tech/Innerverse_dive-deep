const btn = document.getElementById("beginBtn");
const subtitle = document.querySelector("h2");
const text = document.querySelector("p");

btn.addEventListener("click", () => {
  btn.style.display = "none";
  subtitle.style.opacity = "0.4";

  const circle = document.createElement("div");
  circle.style.width = "120px";
  circle.style.height = "120px";
  circle.style.border = "1px solid #c9c2b8";
  circle.style.borderRadius = "50%";
  circle.style.margin = "30px auto";
  circle.style.transition = "transform 4s ease-in-out, opacity 4s";
  circle.style.opacity = "0.7";
  document.body.appendChild(circle);

  function breatheIn() {
    text.textContent = "Breathe in...";
    circle.style.transitionDuration = "4s";
    circle.style.transform = "scale(1.5)";
    setTimeout(breatheOut, 4000);
  }

  function breatheOut() {
    text.textContent = "Breathe out...";
    circle.style.transitionDuration = "6s";
    circle.style.transform = "scale(1)";
    setTimeout(breatheIn, 6000);
  }

  breatheIn();
});
