let currentHidden = 0;
let hiddenImages = ["hidden1.png", "hidden2.png", "hidden3.png"];

const music = document.getElementById("bgMusic");

function startExperience() {
  document.getElementById("opening").classList.remove("active");
  document.getElementById("sections").classList.add("active");
  music.play();
}

function openSection(section) {
  document.getElementById("sections").classList.remove("active");
  document.getElementById("hidden").classList.add("active");
  currentHidden = 0;
  showHidden();
}

function showHidden() {
  document.getElementById("hiddenImage").src = hiddenImages[currentHidden];
}

function nextHidden() {
  currentHidden++;
  if (currentHidden < hiddenImages.length) {
    showHidden();
  } else {
    document.getElementById("hidden").classList.remove("active");
    document.getElementById("restart").style.display = "block";
  }
}

function restart() {
  location.reload();
}
