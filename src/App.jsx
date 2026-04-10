import { useState } from "react";
import Clock from "./components/Clock";
import Confetti from "./components/Confetti";
import Toggle from "./components/Toggle";
import "./App.css";

export default function App() {
  const [showConfetti, setShowConfetti] = useState(true);

  function handleToggle() {
    setShowConfetti(!showConfetti);
  }

  return (
    <div className="app">
      <h1>✿ My App ✿</h1>
      {showConfetti && <Confetti />}
      <div className="grid">
        <Clock />
        <Toggle isOn={showConfetti} onToggle={handleToggle} />
      </div>
    </div>
  );
}