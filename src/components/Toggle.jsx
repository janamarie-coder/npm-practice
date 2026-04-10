export default function Toggle({ isOn, onToggle }) {
  return (
    <div className="card">
      <h2>✨ Confetti Toggle</h2>
      <p>{isOn ? "Confetti is ON! 🎉" : "Confetti is OFF"}</p>
      <button className="toggle-btn" onClick={onToggle}>
        {isOn ? "Stop" : "Start"} Confetti
      </button>
    </div>
  );
}