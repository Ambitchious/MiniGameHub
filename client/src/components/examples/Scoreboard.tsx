import { Scoreboard } from "../Scoreboard";

// todo: remove mock functionality
const mockScores = [
  { id: "1", rank: 1, playerName: "GameMaster99", score: 2450, level: 15, date: "Nov 29" },
  { id: "2", rank: 2, playerName: "SimonPro", score: 2100, level: 13, date: "Nov 28" },
  { id: "3", rank: 3, playerName: "MemoryKing", score: 1890, level: 12, date: "Nov 28" },
  { id: "4", rank: 4, playerName: "Player123", score: 1650, level: 11, date: "Nov 27", isCurrentUser: true },
  { id: "5", rank: 5, playerName: "CoolGamer", score: 1400, level: 10, date: "Nov 27" },
];

export default function ScoreboardExample() {
  return <Scoreboard scores={mockScores} currentUserName="Player123" />;
}
