import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { GameHeader } from "@/components/GameHeader";
import { Scoreboard } from "@/components/Scoreboard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RefreshCw } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import type { Score } from "@shared/schema";

interface RankedScore extends Score {
  rank: number;
}

export default function ScoreboardPage() {
  const [selectedGame, setSelectedGame] = useState("simon");

  const { data: scores = [], isLoading, isRefetching } = useQuery<RankedScore[]>({
    queryKey: ["/api/scores", selectedGame],
    queryFn: async () => {
      const response = await fetch(`/api/scores?gameId=${selectedGame}&limit=10`);
      if (!response.ok) throw new Error("Failed to fetch scores");
      return response.json();
    },
  });

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/scores", selectedGame] });
  };

  const currentPlayerName = localStorage.getItem("playerName") || "";
  
  const formattedScores = scores.map((score) => ({
    id: score.id,
    rank: score.rank,
    playerName: score.playerName,
    score: score.score,
    level: score.level,
    date: new Date(score.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    isCurrentUser: score.playerName === currentPlayerName,
  }));

  return (
    <div className="min-h-screen flex flex-col">
      <GameHeader />
      
      <main className="flex-1 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-game text-xl sm:text-2xl mb-2">LEADERBOARD</h1>
            <p className="text-muted-foreground">
              Top players from around the world
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <Select value={selectedGame} onValueChange={setSelectedGame}>
              <SelectTrigger className="w-full sm:w-48" data-testid="select-game">
                <SelectValue placeholder="Select game" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="simon">Simon Says</SelectItem>
                <SelectItem value="memory" disabled>Memory Match</SelectItem>
                <SelectItem value="reaction" disabled>Reaction Timer</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={handleRefresh}
              disabled={isLoading || isRefetching}
              data-testid="button-refresh"
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefetching ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">
              Loading scores...
            </div>
          ) : (
            <Scoreboard 
              scores={formattedScores} 
              title="Simon Says - Top 10"
              currentUserName={currentPlayerName}
            />
          )}
        </div>
      </main>
    </div>
  );
}
