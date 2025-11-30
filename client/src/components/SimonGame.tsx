import { useState, useEffect, useCallback } from "react";
import { SimonPad } from "./SimonPad";
import { ScoreDisplay } from "./ScoreDisplay";
import { StatusMessage } from "./StatusMessage";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useSimonGame, type PadColor } from "@/hooks/useSimonGame";
import { Play, RotateCcw, Volume2, VolumeX, Eye, Zap, Gauge } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SimonGameProps {
  onGameEnd?: (score: number, level: number) => void;
}

const keyToPad: Record<string, PadColor> = {
  "1": "green",
  "2": "red",
  "3": "yellow",
  "4": "blue",
};

export function SimonGame({ onGameEnd }: SimonGameProps) {
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem("simonSoundEnabled");
    return saved !== "false";
  });
  const [highContrast, setHighContrast] = useState(() => {
    const saved = localStorage.getItem("simonHighContrast");
    return saved === "true";
  });
  const [reducedMotion, setReducedMotion] = useState(() => {
    const saved = localStorage.getItem("simonReducedMotion");
    return saved === "true" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isStrict, setIsStrict] = useState(() => {
    const saved = localStorage.getItem("simonStrict");
    return saved === "true";
  });
  const [tempo, setTempo] = useState(() => {
    const saved = localStorage.getItem("simonTempo");
    return saved ? parseInt(saved, 10) : 3;
  });

  const {
    currentLevel,
    bestScore,
    currentScore,
    status,
    activePad,
    startGame,
    handlePadClick,
    resetGame,
  } = useSimonGame({ soundEnabled, reducedMotion, isStrict, tempo });

  useEffect(() => {
    localStorage.setItem("simonSoundEnabled", soundEnabled.toString());
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem("simonHighContrast", highContrast.toString());
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem("simonReducedMotion", reducedMotion.toString());
  }, [reducedMotion]);

  useEffect(() => {
    localStorage.setItem("simonStrict", isStrict.toString());
  }, [isStrict]);

  useEffect(() => {
    localStorage.setItem("simonTempo", tempo.toString());
  }, [tempo]);

  useEffect(() => {
    if (status === "gameover" && onGameEnd) {
      onGameEnd(currentScore, currentLevel);
    }
  }, [status, currentScore, currentLevel, onGameEnd]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (status !== "playing") return;
    
    const pad = keyToPad[e.key];
    if (pad) {
      handlePadClick(pad);
    }
  }, [status, handlePadClick]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const isDisabled = status === "watching" || status === "idle";

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto px-4">
      <ScoreDisplay
        currentLevel={currentLevel}
        bestScore={bestScore}
        currentScore={currentScore}
      />

      <StatusMessage status={status} level={currentLevel} isStrict={isStrict} />

      <div className="relative w-full max-w-sm aspect-square">
        <div className="grid grid-cols-2 gap-3 w-full h-full">
          <SimonPad
            color="green"
            isActive={activePad === "green"}
            isDisabled={isDisabled}
            onClick={() => handlePadClick("green")}
            keyboardKey="1"
            highContrast={highContrast}
            reducedMotion={reducedMotion}
          />
          <SimonPad
            color="red"
            isActive={activePad === "red"}
            isDisabled={isDisabled}
            onClick={() => handlePadClick("red")}
            keyboardKey="2"
            highContrast={highContrast}
            reducedMotion={reducedMotion}
          />
          <SimonPad
            color="yellow"
            isActive={activePad === "yellow"}
            isDisabled={isDisabled}
            onClick={() => handlePadClick("yellow")}
            keyboardKey="3"
            highContrast={highContrast}
            reducedMotion={reducedMotion}
          />
          <SimonPad
            color="blue"
            isActive={activePad === "blue"}
            isDisabled={isDisabled}
            onClick={() => handlePadClick("blue")}
            keyboardKey="4"
            highContrast={highContrast}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center w-full">
        {status === "idle" || status === "gameover" ? (
          <Button onClick={startGame} size="lg" data-testid="button-start">
            <Play className="mr-2 h-5 w-5" />
            {status === "gameover" ? "Play Again" : "Start Game"}
          </Button>
        ) : (
          <Button onClick={resetGame} variant="outline" size="lg" data-testid="button-reset">
            <RotateCcw className="mr-2 h-5 w-5" />
            Reset
          </Button>
        )}
      </div>

      <Card className="w-full max-w-md">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="strict-mode" className="flex items-center gap-2 text-sm">
                <Zap className="h-4 w-4" />
                Strict Mode
              </Label>
              <Switch
                id="strict-mode"
                checked={isStrict}
                onCheckedChange={setIsStrict}
                disabled={status !== "idle" && status !== "gameover"}
                data-testid="switch-strict"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="sound-toggle" className="flex items-center gap-2 text-sm">
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                Sound
              </Label>
              <Switch
                id="sound-toggle"
                checked={soundEnabled}
                onCheckedChange={setSoundEnabled}
                data-testid="switch-sound"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="high-contrast" className="flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4" />
                High Contrast
              </Label>
              <Switch
                id="high-contrast"
                checked={highContrast}
                onCheckedChange={setHighContrast}
                data-testid="switch-high-contrast"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="reduced-motion" className="flex items-center gap-2 text-sm">
                <Zap className="h-4 w-4" />
                Reduced Motion
              </Label>
              <Switch
                id="reduced-motion"
                checked={reducedMotion}
                onCheckedChange={setReducedMotion}
                data-testid="switch-reduced-motion"
              />
            </div>

            <div className="sm:col-span-2 space-y-2">
              <Label className="flex items-center gap-2 text-sm">
                <Gauge className="h-4 w-4" />
                Speed: {tempo === 1 ? "Slow" : tempo === 3 ? "Normal" : tempo === 5 ? "Fast" : `${tempo}`}
              </Label>
              <Slider
                value={[tempo]}
                onValueChange={([value]) => setTempo(value)}
                min={1}
                max={5}
                step={1}
                disabled={status !== "idle" && status !== "gameover"}
                data-testid="slider-tempo"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground text-center">
        Use keyboard keys <kbd className="px-2 py-1 bg-muted rounded text-xs">1</kbd>{" "}
        <kbd className="px-2 py-1 bg-muted rounded text-xs">2</kbd>{" "}
        <kbd className="px-2 py-1 bg-muted rounded text-xs">3</kbd>{" "}
        <kbd className="px-2 py-1 bg-muted rounded text-xs">4</kbd> to play
      </p>
    </div>
  );
}
