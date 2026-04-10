import ReactConfetti from "react-confetti";

export default function Confetti() {
  return (
    <ReactConfetti
      numberOfPieces={300}
      gravity={0.05}
       colors={["#f4a7b9", "#fde8ef", "#f9c6d0", "#e8a0b4", "#ffccd5"]}
    />
  );
}
