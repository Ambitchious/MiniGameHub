import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { Gamepad2, Trophy, Home, Settings, Volume2, VolumeX, Eye, Zap } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";

interface GameHeaderProps {
  soundEnabled?: boolean;
  onSoundToggle?: () => void;
  highContrast?: boolean;
  onHighContrastToggle?: () => void;
  reducedMotion?: boolean;
  onReducedMotionToggle?: () => void;
  showSettings?: boolean;
}

export function GameHeader({
  soundEnabled = true,
  onSoundToggle,
  highContrast = false,
  onHighContrastToggle,
  reducedMotion = false,
  onReducedMotionToggle,
  showSettings = false,
}: GameHeaderProps) {
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 gap-4">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 cursor-pointer">
            <Gamepad2 className="h-6 w-6 text-primary" />
            <span className="font-game text-sm hidden sm:inline">SIMON</span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <Link href="/">
            <Button
              variant={location === "/" ? "secondary" : "ghost"}
              size="sm"
              data-testid="nav-home"
            >
              <Home className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Home</span>
            </Button>
          </Link>
          <Link href="/play">
            <Button
              variant={location === "/play" ? "secondary" : "ghost"}
              size="sm"
              data-testid="nav-play"
            >
              <Gamepad2 className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Play</span>
            </Button>
          </Link>
          <Link href="/scoreboard">
            <Button
              variant={location === "/scoreboard" ? "secondary" : "ghost"}
              size="sm"
              data-testid="nav-scoreboard"
            >
              <Trophy className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Scores</span>
            </Button>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {showSettings && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-settings">
                  <Settings className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Game Settings</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="flex items-center justify-between"
                  onSelect={(e) => e.preventDefault()}
                >
                  <div className="flex items-center gap-2">
                    {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    <span>Sound</span>
                  </div>
                  <Switch
                    checked={soundEnabled}
                    onCheckedChange={onSoundToggle}
                    data-testid="switch-sound"
                  />
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center justify-between"
                  onSelect={(e) => e.preventDefault()}
                >
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span>High Contrast</span>
                  </div>
                  <Switch
                    checked={highContrast}
                    onCheckedChange={onHighContrastToggle}
                    data-testid="switch-high-contrast"
                  />
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="flex items-center justify-between"
                  onSelect={(e) => e.preventDefault()}
                >
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4" />
                    <span>Reduced Motion</span>
                  </div>
                  <Switch
                    checked={reducedMotion}
                    onCheckedChange={onReducedMotionToggle}
                    data-testid="switch-reduced-motion"
                  />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
