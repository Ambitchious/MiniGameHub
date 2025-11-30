import { SimonGame } from "../SimonGame";

export default function SimonGameExample() {
  return (
    <SimonGame
      onGameEnd={(score, level) => console.log(`Game ended! Score: ${score}, Level: ${level}`)}
    />
  );
}
