import hijabi_girl from '../../public/hijabi_girl.jpg'

const Founder = () => {
  return (
    <section className='bg-gray-50 py-20 lg:py-40 px-4'>
      <div className='max-w-7xl mx-auto relative'>
        {/* Founder Image */}
        <div className='absolute right-0 top-1/2 -translate-y-1/2 z-20 hidden md:block'>
          <div className='w-64 h-auto rounded-2xl shadow-2xl bg-white flex items-center justify-center border-8 border-white'>
            <img className='rounded-2xl' src={hijabi_girl.src} alt="مروة" />
          </div>
        </div>

        {/* Mobile Image */}
        <div className='md:hidden mb-8 flex justify-center'>
          <div className='w-48 h-auto rounded-2xl shadow-2xl bg-white flex items-center justify-center border-8 border-white'>
            <img className='rounded-2xl' src={hijabi_girl.src} alt="مروة" />
          </div>
        </div>

        {/* Content Box with Kid-Friendly Gradient */}
        <div className='bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 rounded-2xl shadow-2xl md:mr-32 p-8 md:p-12 md:pr-40 relative overflow-hidden'>
          
          <div className='text-white relative z-10 text-right'>
            <h2 className='text-3xl md:text-5xl font-bold mb-6 drop-shadow-md'>المؤسسة والمديرة التنفيذية</h2>
            <p className='text-base md:text-lg leading-relaxed mb-8 drop-shadow-sm'>
              في مركز ألعب لأتكلم لعلاج النطق واللغة، رؤيتنا هي منح كل طفل الفرصة للتعبير عن نفسه.
              نؤمن بأن كل كلمة لها قيمة وكل صوت يستحق أن يُسمع. بالتفاني والرحمة، نجمع بين أحدث
              الأساليب العلمية والجلسات العلاجية التفاعلية الممتعة التي تساعد الأطفال على النمو في
              الثقة والتواصل والفرح.
            </p>
            <button className='bg-white hover:bg-coral-400 hover:text-orange-600 hover:cursor-pointer text-slate-700 px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 group shadow-lg hover:shadow-xl transform hover:scale-105 flex-row-reverse'>
              <span className='transform group-hover:-translate-x-1 transition-transform'>←</span>
              اقرأ المزيد
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Founder