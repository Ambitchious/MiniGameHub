import { GameCard } from "../GameCard";
import { Gamepad2 } from "lucide-react";

export default function GameCardExample() {
  return (
    <div className="max-w-sm">
      <GameCard
        id="simon"
        title="Simon Says"
        description="Test your memory by repeating increasingly longer sequences of colors and sounds."
        icon={Gamepad2}
        difficulty="Medium"
        highScore={42}
        playUrl="/play"
      />
    </div>
  );
}
