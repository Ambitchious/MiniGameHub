import { useState } from "react";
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

// todo: remove mock functionality - fetch from /api/scores
const mockScores = [
  { id: "1", rank: 1, playerName: "GameMaster99", score: 2450, level: 15, date: "Nov 29" },
  { id: "2", rank: 2, playerName: "SimonPro", score: 2100, level: 13, date: "Nov 28" },
  { id: "3", rank: 3, playerName: "MemoryKing", score: 1890, level: 12, date: "Nov 28" },
  { id: "4", rank: 4, playerName: "Player123", score: 1650, level: 11, date: "Nov 27" },
  { id: "5", rank: 5, playerName: "CoolGamer", score: 1400, level: 10, date: "Nov 27" },
  { id: "6", rank: 6, playerName: "SpeedRunner", score: 1200, level: 9, date: "Nov 26" },
  { id: "7", rank: 7, playerName: "QuickFingers", score: 980, level: 8, date: "Nov 26" },
  { id: "8", rank: 8, playerName: "MemoryChamp", score: 850, level: 7, date: "Nov 25" },
  { id: "9", rank: 9, playerName: "GameNovice", score: 720, level: 6, date: "Nov 25" },
  { id: "10", rank: 10, playerName: "NewPlayer", score: 550, level: 5, date: "Nov 24" },
];

export default function ScoreboardPage() {
  const [selectedGame, setSelectedGame] = useState("simon");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // todo: remove mock functionality - should refetch from API
    setTimeout(() => {
      setIsRefreshing(false);
      console.log("Scores refreshed");
    }, 500);
  };

  const currentPlayerName = localStorage.getItem("playerName") || "";
  const scoresWithCurrentUser = mockScores.map((score) => ({
    ...score,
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
              disabled={isRefreshing}
              data-testid="button-refresh"
            >
              <RefreshCw className={`mr-2 h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          <Scoreboard 
            scores={scoresWithCurrentUser} 
            title="Simon Says - Top 10"
            currentUserName={currentPlayerName}
          />
        </div>
      </main>
    </div>
  );
}
