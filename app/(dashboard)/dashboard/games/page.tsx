import React from 'react';
import Link from 'next/link';
import { Gamepad2 } from 'lucide-react';
import bunny_adventure_img from '@/public/start_bg.png';
import mimi from '@/public/mimi.jpg';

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
      title: "الببغاء توتو وميمي يتعلمان معا",
      description: "انضم إلى توتو وميمي في مغامرة تعليمية ممتعة!",
      image: mimi,
      route: "/dashboard/games/parrot-toto"
    },
    {
      id: 3,
      title: "قلها صح",
      description: "كرر الكلمات لتدريب مهارات النطق لديك!",
      image: "",
      route: "/dashboard/games/say-it-right"
    },
    {
      id: 4,
      title: "مسابقة التهجئة",
      description: "اختبر مهاراتك في التهجئة بكلمات تحدي!",
      image: "",
      route: "/dashboard/games/spelling-bee"
    },
    {
      id: 5,
      title: "مغامرة القواعد",
      description: "انطلق في مغامرة أثناء تعلم قواعد اللغة!",
      image: "",
      route: "/dashboard/games/grammar-quest"
    },
    {
      id: 6,
      title: "بناء المفردات",
      description: "وسع مفرداتك مع تحديات مثيرة!",
      image: "",
      route: "/dashboard/games/vocab-builder"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8" dir="rtl">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">
          ألعاب ممتعة للتعلم
        </h1>
        <p className="text-xl text-gray-600">
          قم باختيار اللعبة المناسبة لك وابدأ التعلم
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
                  <Gamepad2 className="w-5 h-5" />
                  <span>بدء اللعبة</span>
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