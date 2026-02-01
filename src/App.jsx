import { useState } from "react";
import Timer from "./Timer";
import Controls from "./Controls";
import "./App.css";

export default function App() {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="container">
        <h1>Pomodoro App</h1>
        <div className="time">
          <Timer time={time} />
        </div>
        <div className="btn">
          <Controls
            time={time}
            setTime={setTime}
            isRunning={isRunning}
            setIsRunning={setIsRunning}/>
        </div>
    </div>
  );
}
