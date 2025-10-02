"use client";

import { useParams } from "next/navigation";

export default function GameDetailPage() {
  const { game_name } = useParams();

  // You could also fetch from DB or define a map of games
  const games: Record<string, { title: string; description: string;}> = {
    "word-explorer": {
      title: "Word Explorer",
      description: "Practice pronouncing words with fun adventures!",
    },
    "memory-match": {
      title: "Memory Match",
      description: "Match pictures with sounds to boost your memory!",
    },
    "say-it-right": {
      title: "Say it Right",
      description: "Repeat words to train your pronunciation skills!",
    },
    "spelling-bee": {
      title: "Spelling Bee",
      description: "Test your spelling skills with challenging words!",
    },
    "grammar-quest": {
      title: "Grammar Quest",
      description: "Go on an adventure while learning grammar rules!",
    },
    "vocab-builder": {
      title: "Vocab Builder",
      description: "Expand your vocabulary with exciting challenges!",
    },
  };

  const game = games[game_name as string];

  if (!game) {
    return <p className="p-8 text-center">Game not found 🚫</p>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-50 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{game.title}</h1>
        <p className="text-lg text-gray-600 mb-8">{game.description}</p>
      </div>
    </div>
  );
}
