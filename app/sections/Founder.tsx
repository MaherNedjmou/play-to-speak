import hijabi_girl from '../../public/hijabi_girl.jpg'

const Founder = () => {
  return (
    <section className='bg-gray-50 py-20 lg:py-40 px-4'>
      <div className='max-w-7xl mx-auto relative'>
        {/* Founder Image */}
        <div className='absolute left-0 top-1/2 -translate-y-1/2 z-20 hidden md:block'>
          <div className='w-64 h-auto rounded-2xl shadow-2xl bg-white flex items-center justify-center border-8 border-white'>
            <img className='rounded-2xl' src={hijabi_girl.src} alt="Marwa" />
          </div>
        </div>

        {/* Mobile Image */}
        <div className='md:hidden mb-8 flex justify-center'>
          <div className='w-48 h-auto rounded-2xl shadow-2xl bg-white flex items-center justify-center border-8 border-white'>
            <img className='rounded-2xl' src={hijabi_girl.src} alt="Marwa" />
          </div>
        </div>

        {/* Content Box with Kid-Friendly Gradient */}
        <div className='bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 rounded-2xl shadow-2xl md:ml-32 p-8 md:p-12 md:pl-40 relative overflow-hidden'>
          
          <div className='text-white relative z-10'>
            <h2 className='text-3xl md:text-5xl font-bold mb-6 drop-shadow-md'>Founder and CEO</h2>
            <p className='text-base md:text-lg leading-relaxed mb-8 drop-shadow-sm'>
              At ألعب لأتكلم Center for Speech and Language Therapy, our vision is to
              give every child the opportunity to express themselves. We believe
              that every word has value and every voice deserves to be heard.
              With dedication and compassion, we combine the latest scientific
              methods with interactive and enjoyable therapy sessions that help
              children grow in confidence, communication, and joy.
            </p>
            <button className='bg-white hover:bg-coral-400 hover:text-orange-600 hover:cursor-pointer text-slate-700 px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 group shadow-lg hover:shadow-xl transform hover:scale-105'>
              Read More 
              <span className='transform group-hover:translate-x-1 transition-transform'>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Founder