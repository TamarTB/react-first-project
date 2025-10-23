import React from "react";

function Item2() {
  function startClock() {
    const clockElement = document.getElementById("clock");
    if (clockElement) {
      clockElement.innerText = new Date().toLocaleTimeString();
      setInterval(() => {
        clockElement.innerText = new Date().toLocaleTimeString();
      }, 1000);
    }
  }

  setTimeout(startClock, 0);

  return (
    <div>
      <h1>שעון</h1>
      <p id="clock"></p>
    </div>
  );
}

export default Item2;