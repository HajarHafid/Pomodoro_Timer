import { useEffect } from "react";
import "./controls.css"
export default function Controls({ time, setTime, isRunning, setIsRunning }) {

  useEffect(() => {
    let interval;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((t) => t - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, time]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setTime(25 * 60);
  };



  return (
    <div>
      <button className="buttonStyle" style={{ marginLeft: "0" }} onClick={start}>Start</button>
      <button className="buttonStyle" onClick={pause}>Pause</button>
      <button className="buttonStyle" onClick={reset}>Reset</button>
    </div>
  );
}
