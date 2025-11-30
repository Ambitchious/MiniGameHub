import { useState, useCallback, useRef, useEffect } from "react";

export type PadColor = "green" | "red" | "yellow" | "blue";
export type GameStatus = "idle" | "watching" | "playing" | "success" | "error" | "gameover";

interface UseSimonGameOptions {
  soundEnabled: boolean;
  reducedMotion: boolean;
  isStrict: boolean;
  tempo: number;
}

interface UseSimonGameReturn {
  sequence: PadColor[];
  playerSequence: PadColor[];
  currentLevel: number;
  bestScore: number;
  currentScore: number;
  status: GameStatus;
  activePad: PadColor | null;
  startGame: () => void;
  handlePadClick: (color: PadColor) => void;
  resetGame: () => void;
}

const PAD_COLORS: PadColor[] = ["green", "red", "yellow", "blue"];
const PAD_FREQUENCIES: Record<PadColor, number> = {
  green: 329.63,
  red: 261.63,
  yellow: 220.00,
  blue: 164.81,
};

function generateRandomColor(): PadColor {
  return PAD_COLORS[Math.floor(Math.random() * PAD_COLORS.length)];
}

function playTone(frequency: number, duration: number = 200, enabled: boolean = true) {
  if (!enabled) return;
  
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (e) {
    console.log("Audio not supported");
  }
}

export function useSimonGame({
  soundEnabled,
  reducedMotion,
  isStrict,
  tempo,
}: UseSimonGameOptions): UseSimonGameReturn {
  const [sequence, setSequence] = useState<PadColor[]>([]);
  const [playerSequence, setPlayerSequence] = useState<PadColor[]>([]);
  const [currentLevel, setCurrentLevel] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem("simonBestScore");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [currentScore, setCurrentScore] = useState(0);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [activePad, setActivePad] = useState<PadColor | null>(null);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isPlayingSequenceRef = useRef(false);

  const getDelay = useCallback(() => {
    return Math.max(200, 600 - (tempo - 1) * 100);
  }, [tempo]);

  const clearTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const playSequence = useCallback(async (seq: PadColor[]) => {
    isPlayingSequenceRef.current = true;
    setStatus("watching");
    
    const delay = getDelay();
    
    for (let i = 0; i < seq.length; i++) {
      if (!isPlayingSequenceRef.current) break;
      
      await new Promise<void>((resolve) => {
        timeoutRef.current = setTimeout(() => {
          setActivePad(seq[i]);
          playTone(PAD_FREQUENCIES[seq[i]], delay * 0.8, soundEnabled);
          
          timeoutRef.current = setTimeout(() => {
            setActivePad(null);
            resolve();
          }, delay * 0.8);
        }, delay * 0.3);
      });
    }
    
    if (isPlayingSequenceRef.current) {
      setStatus("playing");
    }
    isPlayingSequenceRef.current = false;
  }, [getDelay, soundEnabled]);

  const startGame = useCallback(() => {
    clearTimeouts();
    isPlayingSequenceRef.current = false;
    
    const firstColor = generateRandomColor();
    setSequence([firstColor]);
    setPlayerSequence([]);
    setCurrentLevel(1);
    setCurrentScore(0);
    setStatus("watching");
    
    setTimeout(() => {
      playSequence([firstColor]);
    }, 500);
  }, [clearTimeouts, playSequence]);

  const resetGame = useCallback(() => {
    clearTimeouts();
    isPlayingSequenceRef.current = false;
    setSequence([]);
    setPlayerSequence([]);
    setCurrentLevel(0);
    setCurrentScore(0);
    setStatus("idle");
    setActivePad(null);
  }, [clearTimeouts]);

  const handlePadClick = useCallback((color: PadColor) => {
    if (status !== "playing") return;
    
    playTone(PAD_FREQUENCIES[color], 200, soundEnabled);
    
    const newPlayerSequence = [...playerSequence, color];
    setPlayerSequence(newPlayerSequence);
    
    const currentIndex = newPlayerSequence.length - 1;
    
    if (color !== sequence[currentIndex]) {
      if (isStrict) {
        setStatus("gameover");
        if (currentScore > bestScore) {
          setBestScore(currentScore);
          localStorage.setItem("simonBestScore", currentScore.toString());
        }
      } else {
        setStatus("error");
        setPlayerSequence([]);
        setTimeout(() => {
          playSequence(sequence);
        }, 1000);
      }
      return;
    }
    
    if (newPlayerSequence.length === sequence.length) {
      const newScore = currentScore + currentLevel * 10;
      setCurrentScore(newScore);
      setStatus("success");
      
      setTimeout(() => {
        const newColor = generateRandomColor();
        const newSequence = [...sequence, newColor];
        setSequence(newSequence);
        setPlayerSequence([]);
        setCurrentLevel(currentLevel + 1);
        playSequence(newSequence);
      }, 1000);
    }
  }, [status, playerSequence, sequence, soundEnabled, isStrict, currentScore, bestScore, currentLevel, playSequence]);

  useEffect(() => {
    if (currentScore > bestScore) {
      setBestScore(currentScore);
      localStorage.setItem("simonBestScore", currentScore.toString());
    }
  }, [currentScore, bestScore]);

  useEffect(() => {
    return () => {
      clearTimeouts();
      isPlayingSequenceRef.current = false;
    };
  }, [clearTimeouts]);

  return {
    sequence,
    playerSequence,
    currentLevel,
    bestScore,
    currentScore,
    status,
    activePad,
    startGame,
    handlePadClick,
    resetGame,
  };
}
