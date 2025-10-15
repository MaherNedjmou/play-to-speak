"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

export default function GameDetailPage() {
  const { game_name } = useParams();

  const games: Record<
    string,
    { title: string; path: string }
  > = {
    "bunny-adventure": {
      title: "مغامرة أرنوبة",
      path: "/games/bunny-adventure/index.html",
    },
    "parrot-toto": {
      title: "الببغاء توتو وميمي يتعلمان معا",
      path: "/games/parrot-toto/index.html",
    },
    "say-it-right": {
      title: "انطقها بشكل صحيح",
      path: "/games/say-it-right/index.html",
    },
    "spelling-bee": {
      title: "مسابقة التهجئة",
      path: "/games/spelling-bee/index.html",
    },
    "grammar-quest": {
      title: "مغامرة القواعد",
      path: "/games/grammar-quest/index.html",
    },
    "vocab-builder": {
      title: "بناء المفردات",
      path: "/games/vocab-builder/index.html",
    },
  };

  const game = games[game_name as string];

  if (!game) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold text-gray-700">
        لعبة غير متاحة
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-gradient-to-br from-blue-100 to-teal-50">
      {/* Header */}
      <div className="flex justify-between items-center bg-white/90 backdrop-blur-sm p-4 shadow-md flex-row-reverse">
        <h1 className="text-2xl font-bold text-gray-800">{game.title}</h1>
        <Link
          href="/dashboard/games"
          className="px-4 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold hover:scale-105 transition-transform"
        >
          → رجوع 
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
