function updateTime() {
  const now = new Date();
  const tanggal = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const jam = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const waktu = document.getElementById("waktu");
  if (waktu) {
    waktu.innerText = jam + " - " + tanggal;
  }
}

updateTime();
setInterval(updateTime, 1000);

const navbar = document.querySelector(".glass-nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const dragItem = document.getElementById("time-container");

let isDragging = false;
let offsetX = 0;
let offsetY = 0;
let lastTap = 0;

(function () {
  const saved = JSON.parse(localStorage.getItem("timePosition"));
  if (saved) {
    dragItem.style.left = saved.x + "px";
    dragItem.style.top = saved.y + "px";
    dragItem.style.right = "auto";
    dragItem.style.bottom = "auto";
  }
})();

dragItem.addEventListener("pointerdown", (e) => {
  isDragging = true;
  dragItem.setPointerCapture(e.pointerId);

  const rect = dragItem.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  offsetY = e.clientY - rect.top;

  const now = Date.now();
  if (now - lastTap < 300) {
    dragItem.style.left = "auto";
    dragItem.style.top = "auto";
    dragItem.style.right = "20px";
    dragItem.style.bottom = "20px";
    localStorage.removeItem("timePosition");
  }
  lastTap = now;
});

document.addEventListener("pointermove", (e) => {
  if (!isDragging) return;

  dragItem.style.left = e.clientX - offsetX + "px";
  dragItem.style.top = e.clientY - offsetY + "px";
  dragItem.style.right = "auto";
  dragItem.style.bottom = "auto";
});

document.addEventListener("pointerup", () => {
  if (!isDragging) return;
  isDragging = false;

  const rect = dragItem.getBoundingClientRect();
  localStorage.setItem(
    "timePosition",
    JSON.stringify({ x: rect.left, y: rect.top })
  );
});


