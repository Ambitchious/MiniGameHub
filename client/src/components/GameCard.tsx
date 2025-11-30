import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Play, Trophy, Clock, Zap } from "lucide-react";

interface GameCardProps {
  id: string;
  title: string;
  description: string;
  icon: typeof Play;
  difficulty: "Easy" | "Medium" | "Hard";
  highScore?: number;
  playUrl: string;
  comingSoon?: boolean;
}

const difficultyColors = {
  Easy: "bg-game-green/20 text-game-green border-game-green/30",
  Medium: "bg-game-yellow/20 text-game-yellow border-game-yellow/30",
  Hard: "bg-game-red/20 text-game-red border-game-red/30",
};

export function GameCard({
  id,
  title,
  description,
  icon: Icon,
  difficulty,
  highScore,
  playUrl,
  comingSoon = false,
}: GameCardProps) {
  return (
    <Card 
      className="group flex flex-col h-full hover-elevate"
      data-testid={`card-game-${id}`}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-2">
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            <Icon className="h-8 w-8" />
          </div>
          <Badge variant="outline" className={difficultyColors[difficulty]}>
            {difficulty}
          </Badge>
        </div>
        <CardTitle className="text-xl mt-4">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        {highScore !== undefined && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Trophy className="h-4 w-4" />
            <span>Best Score: {highScore}</span>
          </div>
        )}
      </CardContent>
      <CardFooter>
        {comingSoon ? (
          <Button variant="secondary" disabled className="w-full" data-testid={`button-play-${id}`}>
            <Clock className="mr-2 h-4 w-4" />
            Coming Soon
          </Button>
        ) : (
          <Link href={playUrl} className="w-full">
            <Button className="w-full" data-testid={`button-play-${id}`}>
              <Play className="mr-2 h-4 w-4" />
              Play Now
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
