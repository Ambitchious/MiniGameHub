import { cn } from "@/lib/utils";

export type GameStatus = "idle" | "watching" | "playing" | "success" | "error" | "gameover";

interface StatusMessageProps {
  status: GameStatus;
  level?: number;
  isStrict?: boolean;
}

const statusConfig: Record<GameStatus, { message: string; className: string }> = {
  idle: { message: "Press Start to begin!", className: "bg-muted text-muted-foreground" },
  watching: { message: "Watch the sequence...", className: "bg-primary/10 text-primary" },
  playing: { message: "Your turn! Repeat the sequence", className: "bg-game-green/10 text-game-green" },
  success: { message: "Correct! Level up!", className: "bg-game-green/20 text-game-green" },
  error: { message: "Oops! Try again", className: "bg-game-red/20 text-game-red" },
  gameover: { message: "Game Over!", className: "bg-destructive/20 text-destructive" },
};

export function StatusMessage({ status, level, isStrict }: StatusMessageProps) {
  const config = statusConfig[status];
  
  let message = config.message;
  if (status === "success" && level) {
    message = `Level ${level} complete!`;
  }
  if (status === "error" && isStrict) {
    message = "Wrong! Starting over...";
  }
  if (status === "gameover" && level) {
    message = `Game Over! You reached level ${level}`;
  }

  return (
    <div
      className={cn(
        "px-6 py-3 rounded-lg text-center font-medium transition-all duration-200",
        config.className
      )}
      role="status"
      aria-live="polite"
      data-testid="status-message"
    >
      {message}
    </div>
  );
}
