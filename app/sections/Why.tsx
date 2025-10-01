import puzzle_banner from '../../public/puzzle_banner.png';
const Why = () => {
  return (
    <>
        {/* About Section */}
        <section className="bg-gray-50 py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
            {/* Title */}
            <h1 className="text-4xl font-bold text-orange-500 mb-12 relative inline-block">
                About ألعب لأتكلم
            </h1>

            {/* Content */}
            <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-base">
                <span className="font-semibold">ألعب لأتكلم</span> was founded with one clear mission:
                to help every child express themselves and find their voice. We believe
                that therapy is most effective when it is playful, enjoyable, and
                engaging.
                </p>
                <p className="text-base">
                That’s why our sessions combine modern, evidence-based techniques with
                interactive activities and educational games. This unique approach not
                only develops language and communication skills, but also builds
                children’s confidence and joy in learning.
                </p>
                <p className="text-base">
                Our vision is to make speech and language therapy accessible, effective,
                and fun — so that every child, regardless of their challenges, has the
                chance to communicate, connect, and thrive.
                </p>
            </div>
            </div>
        </section>


        {/* Why Choose Us Section */}
        <section className="bg-gray-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Title */}
                <h2 className="text-4xl font-bold text-orange-500 text-center mb-12">
                Why Choose ألعب لأتكلم?
                </h2>

                {/* Content Box */}
                <div className="bg-gradient-to-r from-teal-400 to-cyan-600 rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
                    <h3 className="text-3xl font-bold text-white text-center mb-10">
                        Why Choose Us
                    </h3>

                    {/* Two Column Grid */}
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-white">
                        {/* Left Column */}
                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Play-based therapy that makes learning fun and engaging</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Tailored programs for every child’s unique needs</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Specialized care for children with speech and language delays</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Support for children with autism, Down syndrome, and other challenges</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Evidence-based methods combined with creativity and care</p>
                            </div>
                            </div>

                            {/* Right Column */}
                            <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Experienced and passionate therapists</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">A warm, safe, and child-friendly environment</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Family-centered approach — parents are part of the journey</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Flexible scheduling that adapts to family life</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-gray-50 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">Building confidence, communication, and independence</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Stats and Vision/Mission Section */}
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
  )
}

export default Why
