function togglePartition(header) {
  const partition = header.parentElement;
  const content = partition.querySelector(".content");
  const video = content.querySelector("video");

  partition.classList.toggle("open");


  if (video) {
    if (!partition.classList.contains("open")) {
      video.pause(); 
    } 
  }
}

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