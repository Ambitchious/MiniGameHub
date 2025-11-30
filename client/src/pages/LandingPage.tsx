import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { GameCard } from "@/components/GameCard";
import { Gamepad2, Grid3X3, Timer, Play, Trophy, Keyboard, Eye, Volume2 } from "lucide-react";
import heroImage from "@assets/generated_images/retro_gaming_hero_background.png";

// todo: remove mock functionality
const games = [
  {
    id: "simon",
    title: "Simon Says",
    description: "Test your memory by repeating increasingly longer sequences of colors and sounds.",
    icon: Gamepad2,
    difficulty: "Medium" as const,
    playUrl: "/play",
    comingSoon: false,
  },
  {
    id: "memory",
    title: "Memory Match",
    description: "Find matching pairs of cards in this classic memory game. Train your brain!",
    icon: Grid3X3,
    difficulty: "Easy" as const,
    playUrl: "/memory",
    comingSoon: true,
  },
  {
    id: "reaction",
    title: "Reaction Timer",
    description: "Test your reflexes! Click as fast as you can when the color changes.",
    icon: Timer,
    difficulty: "Hard" as const,
    playUrl: "/reaction",
    comingSoon: true,
  },
];

const features = [
  {
    icon: Keyboard,
    title: "Keyboard Controls",
    description: "Play using keyboard keys 1-4 for quick and accessible gameplay",
  },
  {
    icon: Volume2,
    title: "Audio Feedback",
    description: "Distinct tones for each color pad generated with WebAudio API",
  },
  {
    icon: Eye,
    title: "Accessibility First",
    description: "High contrast mode and reduced motion options for everyone",
  },
  {
    icon: Trophy,
    title: "Global Leaderboard",
    description: "Compete with players worldwide and climb the rankings",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <section 
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-game text-3xl sm:text-4xl md:text-5xl text-white mb-6 leading-relaxed">
            SIMON GAMES
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Challenge your memory with classic Simon Says and more mini-games. 
            Compete for high scores and have fun!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/play">
              <Button size="lg" className="bg-primary border-primary-border" data-testid="button-hero-play">
                <Play className="mr-2 h-5 w-5" />
                Start Playing
              </Button>
            </Link>
            <Link href="/scoreboard">
              <Button 
                size="lg" 
                variant="outline" 
                className="backdrop-blur-md bg-white/10 border-white/20 text-white"
                data-testid="button-hero-scores"
              >
                <Trophy className="mr-2 h-5 w-5" />
                View Scores
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Game</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select from our collection of memory and reflex games. More games coming soon!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {games.map((game) => (
              <GameCard key={game.id} {...game} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built with accessibility and fun in mind
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div 
                key={feature.title}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="p-4 rounded-full bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-primary" />
            <span className="font-game text-xs">SIMON GAMES</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built with accessibility and fun in mind
          </p>
        </div>
      </footer>
    </div>
  );
}
