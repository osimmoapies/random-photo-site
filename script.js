// JavaScript: asks the Python server for a random photo and shows it in the box.
// If there is no Python server (for example on GitHub Pages), JavaScript picks the photo itself.
const btn = document.getElementById("btn");
const box = document.getElementById("box");
const photo = document.getElementById("photo");
const hint = document.getElementById("hint");
const info = document.getElementById("info");

const PHOTOS = [];
for (let i = 1; i <= 10; i++) PHOTOS.push("photos/photo" + i + ".jpg");

let count = 0;
let last = "";

async function getRandomPhoto() {
  try {
    const response = await fetch("/random");
    if (!response.ok) throw new Error("no server");
    const data = await response.json();
    return { src: data.photo, by: "Python" };
  } catch (e) {
    return { src: PHOTOS[Math.floor(Math.random() * PHOTOS.length)], by: "JavaScript" };
  }
}

btn.addEventListener("click", async () => {
  btn.disabled = true;
  box.classList.add("loading");

  let result = await getRandomPhoto();
  // try again so the same photo does not come twice in a row
  for (let i = 0; i < 5 && result.src === last; i++) result = await getRandomPhoto();
  last = result.src;

  photo.onload = () => {
    box.classList.remove("loading");
    box.classList.add("has-photo");
    hint.hidden = true;
    photo.hidden = false;
    photo.classList.remove("show");
    void photo.offsetWidth; // restart the animation
    photo.classList.add("show");
    count++;
    const name = result.src.split("/").pop();
    info.textContent = count + (count === 1 ? " photo" : " photos") + " picked · now: " + name + " (picked by " + result.by + ")";
    btn.disabled = false;
  };
  photo.onerror = () => {
    box.classList.remove("loading");
    info.textContent = "Could not load the photo, try again";
    btn.disabled = false;
  };
  photo.src = result.src;
});
