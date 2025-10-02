import puzzle_banner from "../../public/puzzle_banner.png";
import Link from "next/link";

const Section = () => {
  return (
    <>
      {/* About Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 className="text-4xl font-bold text-orange-500 mb-12 relative inline-block">
            About Us
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-orange-600 rounded-full"></div>
          </h1>

          {/* Content */}
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">
                "ألعب لأتكلم" Center is a specialized institute for speech and language
                therapy, dedicated to helping children develop communication
                skills and strengthen their confidence. Our approach combines
                individual and group programs designed by expert specialists,
                using the latest scientific methods.
            </p>

            <p className="text-base">
                We believe that therapy is most effective when it is enjoyable.
                That’s why we integrate traditional sessions with interactive
                exercises and educational games. This unique blend motivates
                children, increases their engagement, and makes language
                development a fun and rewarding experience for both children and
                their families.
            </p>
          </div>

          {/* Button */}
          <button className="mt-10 px-8 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full hover:from-orange-500 hover:to-orange-600 hover:cursor-pointer transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-semibold">
            <Link href="/about">Read More</Link>
          </button>
        </div>
      </section>

      {/* Stats & Principles Section */}
      <section
        className="relative py-20 px-4 overflow-hidden"
        style={{
          backgroundImage: `url(${puzzle_banner.src})`,
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800/50 via-slate-700/40 to-slate-800/50"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { number: "5+", label: "Years of Experience" },
              { number: "20+", label: "Expert Therapists" },
              { number: "1K+", label: "Therapy Sessions Delivered" },
              { number: "2K+", label: "Children Helped" },
            ].map((stat, index) => (
              <div key={index} className="flex justify-center">
                <div className="bg-teal-400 text-white p-8 rounded-3xl transform rotate-45 w-40 h-40  flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
                  <div className="transform -rotate-45 text-center">
                    <div className="text-2xl font-bold mb-1">{stat.number}</div>
                    <div className="text-2xs font-semibold leading-tight ">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vision and Mission Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-gradient-to-br from-orange-400 to-orange-500 hover:from-cyan-400 hover:to-teal-600 transition-all text-white rounded-2xl p-8 shadow-2xl relative">
              <div className="absolute -top-8 left-8 bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                <span className="text-3xl">🔭</span>
              </div>
              <h2 className="text-3xl font-bold mb-6 mt-4">Our Vision</h2>
              <p className="leading-relaxed">
                To give every child the chance to express themselves — because
                every word has value and every voice deserves to be heard.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-gradient-to-br from-orange-400 to-orange-500 hover:from-cyan-400 hover:to-teal-600 transition-all text-white rounded-2xl p-8 shadow-2xl relative">
              <div className="absolute -top-8 left-8 bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                <span className="text-3xl">🎯</span>
              </div>
              <h2 className="text-3xl font-bold mb-6 mt-4">Our Mission</h2>
              <ul className="space-y-3 leading-relaxed">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Provide individual and group therapy sessions tailored to
                    each child’s needs.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Use interactive educational games to make therapy engaging
                    and effective.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>
                    Support and guide families to help them reinforce progress
                    at home.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section;
