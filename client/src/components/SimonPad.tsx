import { cn } from "@/lib/utils";
import type { PadColor } from "@/hooks/useSimonGame";

interface SimonPadProps {
  color: PadColor;
  isActive: boolean;
  isDisabled: boolean;
  onClick: () => void;
  keyboardKey: string;
  highContrast?: boolean;
  reducedMotion?: boolean;
}

const padStyles: Record<PadColor, { base: string; active: string; border: string }> = {
  green: {
    base: "bg-game-green",
    active: "brightness-150 scale-105",
    border: "border-green-700 dark:border-green-400",
  },
  red: {
    base: "bg-game-red",
    active: "brightness-150 scale-105",
    border: "border-red-700 dark:border-red-400",
  },
  yellow: {
    base: "bg-game-yellow",
    active: "brightness-125 scale-105",
    border: "border-yellow-600 dark:border-yellow-300",
  },
  blue: {
    base: "bg-game-blue",
    active: "brightness-150 scale-105",
    border: "border-blue-700 dark:border-blue-400",
  },
};

const padPositions: Record<PadColor, string> = {
  green: "rounded-tl-[100px] rounded-tr-md rounded-bl-md rounded-br-md",
  red: "rounded-tl-md rounded-tr-[100px] rounded-bl-md rounded-br-md",
  yellow: "rounded-tl-md rounded-tr-md rounded-bl-[100px] rounded-br-md",
  blue: "rounded-tl-md rounded-tr-md rounded-bl-md rounded-br-[100px]",
};

export function SimonPad({
  color,
  isActive,
  isDisabled,
  onClick,
  keyboardKey,
  highContrast = false,
  reducedMotion = false,
}: SimonPadProps) {
  const styles = padStyles[color];
  const position = padPositions[color];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      className={cn(
        "relative aspect-square w-full",
        styles.base,
        position,
        "border-4",
        styles.border,
        "focus:outline-none focus:ring-4 focus:ring-ring focus:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        !reducedMotion && "transition-all duration-200",
        isActive && !reducedMotion && styles.active,
        isActive && reducedMotion && "opacity-100 ring-4 ring-white",
        highContrast && "border-8",
        !isDisabled && !isActive && "hover:brightness-110"
      )}
      style={{
        filter: isActive ? "brightness(1.5)" : undefined,
      }}
      aria-label={`${color} pad, press ${keyboardKey}`}
      data-testid={`pad-${color}`}
    >
      <span className="absolute bottom-2 right-2 text-white/50 text-xs font-mono">
        {keyboardKey}
      </span>
    </button>
  );
}
