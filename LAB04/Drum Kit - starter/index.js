// select all buttons with class drum
const drumButtons = document.querySelectorAll(".drum");


// Detecting keyboard press and playing sound
const soundMap = {
  "w": "sounds/tom-1.mp3",
  "a": "sounds/tom-2.mp3",
  "s": "sounds/tom-3.mp3",
  "d": "sounds/tom-4.mp3",
  "j": "sounds/snare.mp3",
  "k": "sounds/crash.mp3",
  "l": "sounds/kick-bass.mp3"
};

//  Function to play sound

function playSound(key) {
  const soundFilePath = soundMap[key];
  if (soundFilePath) {
    const audio = new Audio(soundFilePath);
    audio.play();
  }
}

// Function to animate button

function buttonAnimation(currentKey) {
  const activeButton = document.querySelector("." + currentKey);

  if (activeButton) {
    activeButton.classList.add("pressed");

    setTimeout(function() {
      activeButton.classList.remove("pressed");
    }, 150); 
  }
}


drumButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const buttonInnerHTML = this.innerHTML;

    playSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
  });
});


document.addEventListener("keydown", function(event) {

  const keyPressed = event.key;

  if (soundMap.hasOwnProperty(keyPressed)) {
    playSound(keyPressed);
    buttonAnimation(keyPressed);
  }

});
