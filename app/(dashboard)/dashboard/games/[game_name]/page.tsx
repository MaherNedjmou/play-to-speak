"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function GameDetailPage() {
  const { game_name } = useParams();

  const games: Record<
    string,
    { title: string; description: string; path: string }
  > = {
    "crashing-ship": {
      title: "Crashing Ship",
      description: "Practice pronouncing words with fun adventures!",
      path: "/games/crashing-ship/index.html",
    },
    "memory-match": {
      title: "Memory Match",
      description: "Match pictures with sounds to boost your memory!",
      path: "/games/memory-match/index.html",
    },
    "say-it-right": {
      title: "Say it Right",
      description: "Repeat words to train your pronunciation skills!",
      path: "/games/say-it-right/index.html",
    },
    "spelling-bee": {
      title: "Spelling Bee",
      description: "Test your spelling skills with challenging words!",
      path: "/games/spelling-bee/index.html",
    },
    "grammar-quest": {
      title: "Grammar Quest",
      description: "Go on an adventure while learning grammar rules!",
      path: "/games/grammar-quest/index.html",
    },
    "vocab-builder": {
      title: "Vocab Builder",
      description: "Expand your vocabulary with exciting challenges!",
      path: "/games/vocab-builder/index.html",
    },
    "bunny-adventure": {
      title: "Bunny Adventure",
      description: "Help kids learn letters with Bunny’s fun challenge!",
      path: "/games/bunny-adventure/index.html",
    },
  };

  const game = games[game_name as string];

  if (!game) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-gray-700">
        Game not found 🚫
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-br from-blue-100 to-teal-50">
      {/* Header */}
      <div className="flex justify-between items-center bg-white/90 backdrop-blur-sm p-4 shadow-md">
        <h1 className="text-2xl font-bold text-gray-800">{game.title}</h1>
        <Link
          href="/dashboard/games"
          className="px-4 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold hover:scale-105 transition-transform"
        >
          ⬅ Back
        </Link>
      </div>

      {/* Fullscreen Game */}
      <iframe
        src={game.path}
        className="flex-grow w-full h-full"
        allowFullScreen
      ></iframe>
    </div>
  );
}
