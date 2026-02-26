const colors = ["#ff4da6", "#ff99cc", "#ff66b2", "#ff85c1", "#ff1a8c"];

function createBalloon() {
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  balloon.style.animationDuration = (5 + Math.random() * 5) + "s";

  document.getElementById("balloons").appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 10000);
}

setInterval(createBalloon, 300);

window.onload = function() {
  alert("🎈 Surprise Aisha! 🎈");
};