import React from 'react';
import Link from 'next/link';
import { Gamepad2 } from 'lucide-react';
import bunny_adventure_img from '@/public/games/bunny-adventure/assets/start_bg.png';

const Page = () => {
  const games = [
    {
      id: 1,
      title: "مغامرة أرنوبة",
      description: "ساعد أرنوبة في اختيار الطريق الصحيح للعودة إلى المنزل",
      image: bunny_adventure_img,
      bgGradient: "from-pink-400 to-pink-200",
      buttonColor: "from-teal-400 to-teal-500 hover:from-teal-500 hover:to-teal-600",
      route: "/dashboard/games/bunny-adventure"
    },
    {
      id: 2,
      title: "Memory Match",
      description: "Match pictures with sounds to boost your memory!",
      image: "",
      route: "/dashboard/games/memory-match"
    },
    {
      id: 3,
      title: "Say it Right",
      description: "Repeat words to train your pronunciation skills!",
      image: "",
      route: "/dashboard/games/say-it-right"
    },
    {
      id: 4,
      title: "Spelling Bee",
      description: "Test your spelling skills with challenging words!",
      image: "",
      route: "/dashboard/games/spelling-bee"
    },
    {
      id: 5,
      title: "Grammar Quest",
      description: "Go on an adventure while learning grammar rules!",
      image: "",
      route: "/dashboard/games/grammar-quest"
    },
    {
      id: 6,
      title: "Vocab Builder",
      description: "Expand your vocabulary with exciting challenges!",
      image: "",
      route: "/dashboard/games/vocab-builder"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          Fun Games
        </h1>
        <p className="text-xl text-gray-600">
          Choose a game and start your learning adventure!
        </p>
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {games.map((game) => (
          <div
            key={game.id}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
          >
            {/* Game Image/Icon */}
            <div className={`bg-gradient-to-br from-gray-300 to-gray-400 h-48 flex items-center justify-center relative overflow-hidden`}>
              {game.image ? (
                <img
                  src={typeof game.image === "string" ? game.image : game.image.src}
                  className="w-full h-full object-cover"
                  alt={game.title}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-6xl">
                  <Gamepad2 className="w-16 h-16" />
                </div>
              )}
            </div>

            {/* Game Details */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {game.title}
              </h3>
              <p className="text-gray-600 mb-6 min-h-[48px]">
                {game.description}
              </p>

              {/* Play Button */}
              <Link href={game.route}>
                <button className={`w-full bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg hover:cursor-pointer flex items-center justify-center gap-2`}>
                  Play Now!
                  <Gamepad2 className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;