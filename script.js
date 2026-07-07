function togglePartition(header) {
  const partition = header.parentElement;
  const content = partition.querySelector(".content");
  const video = content.querySelector("video");

  partition.classList.toggle("open");
  header.setAttribute("aria-expanded", partition.classList.contains("open"));

  if (video) {
    if (!partition.classList.contains("open")) {
      video.pause();
    }
  }
}

document.querySelectorAll(".partition-header").forEach((header) => {
  header.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      togglePartition(header);
    }
  });
});

const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;


if (localStorage.getItem("theme") === "dark") {
  body.classList.add("darkmode");
  toggleBtn.textContent = "☀ Light Mode";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("darkmode");

  if (body.classList.contains("darkmode")) {
    toggleBtn.textContent = "☀ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});