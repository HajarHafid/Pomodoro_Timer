import { useEffect } from "react";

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
      <button style={{color:"navy"}} onClick={start}>Start</button>
      <button style={{ marginLeft: "15px" ,color:"navy"}} onClick={pause}>Pause</button>
      <button style={{ marginLeft: "15px" ,color:"navy"}}  onClick={reset}>Reset</button>
    </div>
  );
}
