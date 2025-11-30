import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Calendar } from "lucide-react";

interface ScoreEntry {
  id: string;
  rank: number;
  playerName: string;
  score: number;
  level: number;
  date: string;
  isCurrentUser?: boolean;
}

interface ScoreboardProps {
  scores: ScoreEntry[];
  title?: string;
  currentUserName?: string;
}

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Trophy className="h-5 w-5 text-yellow-500" />;
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />;
    case 3:
      return <Award className="h-5 w-5 text-amber-600" />;
    default:
      return null;
  }
}

function getRankStyle(rank: number) {
  switch (rank) {
    case 1:
      return "bg-yellow-500/10 border-yellow-500/30";
    case 2:
      return "bg-gray-400/10 border-gray-400/30";
    case 3:
      return "bg-amber-600/10 border-amber-600/30";
    default:
      return "";
  }
}

export function Scoreboard({ scores, title = "Leaderboard", currentUserName }: ScoreboardProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="flex flex-row items-center gap-2 pb-4">
        <Trophy className="h-6 w-6 text-primary" />
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {scores.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No scores yet. Be the first to play!
          </div>
        ) : (
          <div className="space-y-2">
            <div className="hidden sm:grid grid-cols-12 gap-4 px-4 py-2 text-xs uppercase tracking-wide text-muted-foreground font-medium">
              <div className="col-span-1">Rank</div>
              <div className="col-span-4">Player</div>
              <div className="col-span-2 text-right">Score</div>
              <div className="col-span-2 text-right">Level</div>
              <div className="col-span-3 text-right">Date</div>
            </div>
            
            {scores.map((entry) => (
              <div
                key={entry.id}
                className={`grid grid-cols-12 gap-4 px-4 py-3 rounded-lg border transition-colors ${
                  entry.isCurrentUser 
                    ? "bg-primary/5 border-primary/30" 
                    : getRankStyle(entry.rank) || "bg-muted/30 border-transparent"
                }`}
                data-testid={`score-row-${entry.id}`}
              >
                <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
                  {getRankIcon(entry.rank) || (
                    <span className="text-lg font-bold text-muted-foreground">
                      {entry.rank}
                    </span>
                  )}
                </div>
                <div className="col-span-10 sm:col-span-4 flex items-center gap-2">
                  <span className="font-medium truncate">{entry.playerName}</span>
                  {entry.isCurrentUser && (
                    <Badge variant="secondary" className="text-xs">You</Badge>
                  )}
                </div>
                <div className="col-span-6 sm:col-span-2 text-right font-bold tabular-nums">
                  {entry.score.toLocaleString()}
                </div>
                <div className="col-span-6 sm:col-span-2 text-right text-muted-foreground tabular-nums">
                  Lvl {entry.level}
                </div>
                <div className="col-span-12 sm:col-span-3 flex items-center justify-end gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-3 w-3 hidden sm:block" />
                  <span>{entry.date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
