import { GameHeader } from "../GameHeader";

export default function GameHeaderExample() {
  return (
    <GameHeader
      showSettings={true}
      soundEnabled={true}
      onSoundToggle={() => console.log("Sound toggled")}
      highContrast={false}
      onHighContrastToggle={() => console.log("High contrast toggled")}
      reducedMotion={false}
      onReducedMotionToggle={() => console.log("Reduced motion toggled")}
    />
  );
}
