import puzzle_banner from '../../public/puzzle_banner.png';

const Why = () => {
  return (
    <>
        {/* About Section */}
        <section className="bg-gray-50 py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
            {/* Title */}
            <h1 className="text-4xl font-bold text-orange-500 mb-12 relative inline-block">
                عن ألعب لأتكلم
            </h1>

            {/* Content */}
            <div className="space-y-6 text-gray-700 leading-relaxed text-right">
                <p className="text-base">
                <span className="font-semibold">ألعب لأتكلم</span> تأسست بمهمة واضحة:
                مساعدة كل طفل على التعبير عن نفسه وإيجاد صوته. نؤمن بأن العلاج يكون أكثر فعالية
                عندما يكون مرحًا وممتعًا وجذابًا.
                </p>
                <p className="text-base">
                لهذا السبب تجمع جلساتنا بين التقنيات الحديثة القائمة على الأدلة والأنشطة التفاعلية
                والألعاب التعليمية. هذا النهج الفريد لا يطور مهارات اللغة والتواصل فحسب، بل يبني أيضًا
                ثقة الأطفال وفرحتهم في التعلم.
                </p>
                <p className="text-base">
                رؤيتنا هي جعل علاج النطق واللغة متاحًا وفعالًا وممتعًا — حتى يتمكن كل طفل، بغض النظر
                عن التحديات التي يواجهها، من التواصل والارتباط والازدهار.
                </p>
            </div>
            </div>
        </section>


        {/* Why Choose Us Section */}
        <section className="bg-gray-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Title */}
                <h2 className="text-4xl font-bold text-orange-500 text-center mb-12">
                لماذا تختار ألعب لأتكلم؟
                </h2>

                {/* Content Box */}
                <div className="bg-gradient-to-r from-teal-300 to-cyan-300 rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">

                    {/* Two Column Grid */}
                    <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-gray-800">
                        {/* Right Column */}
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">علاج قائم على اللعب يجعل التعلم ممتعًا وجذابًا</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">برامج مخصصة لاحتياجات كل طفل الفريدة</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">رعاية متخصصة للأطفال الذين يعانون من تأخر النطق واللغة</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">دعم للأطفال المصابين بالتوحد ومتلازمة داون وتحديات أخرى</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">أساليب قائمة على الأدلة مع الإبداع والرعاية</p>
                            </div>
                            </div>

                            {/* Left Column */}
                            <div className="space-y-4">
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">معالجون ذوو خبرة وشغف</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">بيئة دافئة وآمنة وصديقة للأطفال</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">نهج يركز على الأسرة — الآباء جزء من الرحلة</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">جدولة مرنة تتكيف مع حياة الأسرة</p>
                            </div>
                            <div className="flex items-start gap-3 text-right">
                                <span className="text-orange-500 text-xl flex-shrink-0 mt-1">✓</span>
                                <p className="text-base md:text-lg">بناء الثقة والتواصل والاستقلالية</p>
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
              { number: "+5", label: "سنوات من الخبرة" },
              { number: "+20", label: "معالج متخصص" },
              { number: "+1000", label: "جلسة علاجية" },
              { number: "+2000", label: "طفل تم مساعدته" },
            ].map((stat, index) => (
              <div key={index} className="flex justify-center">
                <div className="bg-teal-400 text-white p-8 rounded-3xl transform rotate-45 w-40 h-40 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
                  <div className="transform -rotate-45 text-center">
                    <div className="text-2xl font-bold mb-1">{stat.number}</div>
                    <div className="text-2xs font-semibold leading-tight">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vision and Mission Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="bg-gradient-to-br from-orange-400 to-orange-500 hover:from-cyan-400 hover:to-teal-600 transition-all text-white rounded-2xl p-8 shadow-2xl relative">
              <div className="absolute -top-8 right-8 bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                <span className="text-3xl">🔭</span>
              </div>
              <h2 className="text-3xl font-bold mb-6 mt-4 text-right">رؤيتنا</h2>
              <p className="leading-relaxed text-right">
                منح كل طفل الفرصة للتعبير عن نفسه — لأن كل كلمة لها قيمة وكل صوت يستحق أن يُسمع.
              </p>
            </div>

            {/* Mission Card */}
            <div className="bg-gradient-to-br from-orange-400 to-orange-500 hover:from-cyan-400 hover:to-teal-600 transition-all text-white rounded-2xl p-8 shadow-2xl relative">
              <div className="absolute -top-8 right-8 bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                <span className="text-3xl">🎯</span>
              </div>
              <h2 className="text-3xl font-bold mb-6 mt-4 text-right">مهمتنا</h2>
              <ul className="space-y-3 leading-relaxed text-right">
                <li className="flex items-start">
                  <span className="ml-2">•</span>
                  <span>
                    توفير جلسات علاجية فردية وجماعية مخصصة لاحتياجات كل طفل.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="ml-2">•</span>
                  <span>
                    استخدام الألعاب التعليمية التفاعلية لجعل العلاج جذابًا وفعالًا.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="ml-2">•</span>
                  <span>
                    دعم وتوجيه العائلات لمساعدتهم في تعزيز التقدم في المنزل.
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