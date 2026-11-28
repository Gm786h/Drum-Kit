const sounds = {
  w: "tom-1.mp3",
  a: "tom-2.mp3",
  s: "tom-3.mp3",
  d: "tom-4.mp3",
  j: "snare.mp3",
  k: "crash.mp3",
  l: "kick-bass.mp3",
};

function makeSound(key) {
  const file = sounds[key];
  if (file) {
    new Audio(file).play();
  }
}

document.querySelectorAll(".drum").forEach((button) => {
  button.addEventListener("click", () => makeSound(button.innerHTML));
});

document.addEventListener("keypress", (event) => makeSound(event.key));
