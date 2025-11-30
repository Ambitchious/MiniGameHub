import { useState, useCallback } from "react";
import { SimonGame } from "@/components/SimonGame";
import { GameHeader } from "@/components/GameHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

export default function GamePage() {
  const [showScoreDialog, setShowScoreDialog] = useState(false);
  const [lastScore, setLastScore] = useState({ score: 0, level: 0 });
  const [playerName, setPlayerName] = useState(() => {
    return localStorage.getItem("playerName") || "";
  });
  const { toast } = useToast();

  const handleGameEnd = useCallback((score: number, level: number) => {
    setLastScore({ score, level });
    if (score > 0) {
      setShowScoreDialog(true);
    }
  }, []);

  const handleSubmitScore = useCallback(() => {
    if (!playerName.trim()) {
      toast({
        title: "Name required",
        description: "Please enter your name to submit your score.",
        variant: "destructive",
      });
      return;
    }

    localStorage.setItem("playerName", playerName);
    
    // todo: remove mock functionality - this should POST to /api/scores
    console.log("Submitting score:", {
      playerName,
      score: lastScore.score,
      level: lastScore.level,
      gameId: "simon",
      timestamp: new Date().toISOString(),
    });

    toast({
      title: "Score submitted!",
      description: `You scored ${lastScore.score} points at level ${lastScore.level}.`,
    });

    setShowScoreDialog(false);
  }, [playerName, lastScore, toast]);

  return (
    <div className="min-h-screen flex flex-col">
      <GameHeader showSettings={false} />
      
      <main className="flex-1 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 px-4">
            <h1 className="font-game text-xl sm:text-2xl mb-2">SIMON SAYS</h1>
            <p className="text-muted-foreground">
              Watch the sequence, then repeat it!
            </p>
          </div>

          <SimonGame onGameEnd={handleGameEnd} />
        </div>
      </main>

      <Dialog open={showScoreDialog} onOpenChange={setShowScoreDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center font-game text-lg">GAME OVER</DialogTitle>
            <DialogDescription className="text-center space-y-2">
              <p className="text-2xl font-bold tabular-nums">{lastScore.score} points</p>
              <p className="text-muted-foreground">Level {lastScore.level}</p>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="player-name">Enter your name for the leaderboard</Label>
              <Input
                id="player-name"
                placeholder="Your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                maxLength={20}
                data-testid="input-player-name"
              />
            </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setShowScoreDialog(false)}
              data-testid="button-skip-score"
            >
              Skip
            </Button>
            <Button onClick={handleSubmitScore} data-testid="button-submit-score">
              Submit Score
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
