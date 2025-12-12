import { useState } from "react";
import Timer from "./Timer";
import Controls from "./Controls";

import bg1 from "./assets/bg1.gif";
import bg2 from "./assets/bg2.gif";
import bg3 from "./assets/bg3.gif";
import bg5 from "./assets/bg5.gif";
import bg6 from "./assets/bg6.gif";
import bg7 from "./assets/bg7.gif";

import "./App.css";

export default function App() {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // background = image imported, not string
  const [background, setBackground] = useState(bg1);

  const backgroundStyle = {
    width: "100vw",
    height: "100vh",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundImage: `url(${background})`,
  };

  return (
    <div className="container">
      <div className="content" style={backgroundStyle}>
        <h1 style={{color:"navy"}}>Pomodoro App</h1>

        <div className="time">
          <Timer time={time} />
        </div>

        <div className="btn">
          <Controls
            time={time}
            setTime={setTime}
            isRunning={isRunning}
            setIsRunning={setIsRunning}
          />
        </div>
      </div>

      <section className="section_background">
        <label style={{color:"navy"}}>Select theme:</label>

        <select
          value={background}
          onChange={(e) => setBackground(e.target.value)}
        >
          <option value={bg1}>Background 1</option>
          <option value={bg2}>Background 2</option>
          <option value={bg3}>Background 3</option>
          <option value={bg5}>Background 4</option>
          <option value={bg6}>Background 5</option>
          <option value={bg7}>Background 6</option>
        </select>
      </section>
    </div>
  );
}
