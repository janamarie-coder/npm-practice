import { useState, useEffect } from "react";
import ReactClock from "react-clock";
import "react-clock/dist/Clock.css";

export default function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Clock</h2>
      <ReactClock value={time} />
    </div>
  );
}