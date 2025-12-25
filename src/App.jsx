import React, { useState, useEffect } from "react";
import "./App.css";
const startSound = new Audio("/sounds/start.mp3");
const pauseSound = new Audio("/sounds/pause.mp3");
const resetSound = new Audio("/sounds/reset.mp3");

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
 
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleStart = () => {
    isRunning ? pauseSound.play() : startSound.play();
    setIsRunning(!isRunning);
  };

  const reset = () => {
    resetSound.play();
    setIsRunning(false);
    setTime(0);
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };

  const progress = (time % 60000) / 600;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      
      <div className="stopwatch">
        <h3>Stop-Watch</h3>
      <h2>SCT_WD_Task-02</h2>
        <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>

        <div className="circle">
          <svg>
            <circle cx="100" cy="100" r="90" />
            <circle
              cx="100"
              cy="100"
              r="90"
              style={{
                strokeDashoffset: 565 - progress * 5.65,
              }}
            />
          </svg>
          <div className="time">{formatTime(time)}</div>
        </div>

        <div className="buttons">
          <button className="start" onClick={toggleStart}>
            {isRunning ? "Stop" : "Start"}
          </button>
          <button className="reset" onClick={reset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
