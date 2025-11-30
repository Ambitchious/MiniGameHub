import { useState } from "react";
import { SimonPad } from "../SimonPad";

export default function SimonPadExample() {
  const [activePad, setActivePad] = useState<string | null>(null);

  const handleClick = (color: string) => {
    setActivePad(color);
    setTimeout(() => setActivePad(null), 200);
  };

  return (
    <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
      <SimonPad
        color="green"
        isActive={activePad === "green"}
        isDisabled={false}
        onClick={() => handleClick("green")}
        keyboardKey="1"
      />
      <SimonPad
        color="red"
        isActive={activePad === "red"}
        isDisabled={false}
        onClick={() => handleClick("red")}
        keyboardKey="2"
      />
      <SimonPad
        color="yellow"
        isActive={activePad === "yellow"}
        isDisabled={false}
        onClick={() => handleClick("yellow")}
        keyboardKey="3"
      />
      <SimonPad
        color="blue"
        isActive={activePad === "blue"}
        isDisabled={false}
        onClick={() => handleClick("blue")}
        keyboardKey="4"
      />
    </div>
  );
}
