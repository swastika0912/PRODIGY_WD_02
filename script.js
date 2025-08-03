let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;

function timeToString(time) {
  let mins = Math.floor(time / 60000);
  let secs = Math.floor((time % 60000) / 1000);
  let millis = Math.floor((time % 1000) / 10);

  return (
    (mins < 10 ? "0" + mins : mins) + ":" +
    (secs < 10 ? "0" + secs : secs) + ":" +
    (millis < 10 ? "0" + millis : millis)
  );
}

function startStop() {
  if (!isRunning) {
    startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(function () {
  elapsedTime = Date.now() - startTime;
  document.getElementById("display").textContent = timeToString(elapsedTime);
  document.getElementById("display").classList.add("glow");
  document.getElementById("display").classList.remove("glow");
}, 10);
    isRunning = true;
    document.querySelector(".buttons button:first-child").textContent = "Pause";
  } else {
    clearInterval(timerInterval);
    isRunning = false;
    document.querySelector(".buttons button:first-child").textContent = "Start";
  }
}

function reset() {
  clearInterval(timerInterval);
  document.getElementById("display").textContent = "00:00:00";
  document.getElementById("laps").innerHTML = "";
  elapsedTime = 0;
  isRunning = false;
  lapCount = 0;
  document.querySelector(".buttons button:first-child").textContent = "Start";
}

function lap() {
  if (isRunning) {
    lapCount++;
    const lapTime = timeToString(elapsedTime);
    const lapItem = document.createElement("li");
    lapItem.textContent = "Lap " + lapCount + ": " + lapTime;
    document.getElementById("laps").appendChild(lapItem);
  }
}