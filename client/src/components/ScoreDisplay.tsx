import { Card, CardContent } from "@/components/ui/card";

interface ScoreDisplayProps {
  currentLevel: number;
  bestScore: number;
  currentScore: number;
}

export function ScoreDisplay({ currentLevel, bestScore, currentScore }: ScoreDisplayProps) {
  return (
    <div className="grid grid-cols-3 gap-4 w-full max-w-md">
      <Card className="text-center">
        <CardContent className="p-4">
          <p className="text-3xl font-bold tabular-nums text-foreground" data-testid="text-level">
            {currentLevel}
          </p>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1">Level</p>
        </CardContent>
      </Card>
      <Card className="text-center">
        <CardContent className="p-4">
          <p className="text-3xl font-bold tabular-nums text-foreground" data-testid="text-best-score">
            {bestScore}
          </p>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1">Best</p>
        </CardContent>
      </Card>
      <Card className="text-center">
        <CardContent className="p-4">
          <p className="text-3xl font-bold tabular-nums text-foreground" data-testid="text-current-score">
            {currentScore}
          </p>
          <p className="text-xs uppercase tracking-wide text-muted-foreground mt-1">Score</p>
        </CardContent>
      </Card>
    </div>
  );
}
