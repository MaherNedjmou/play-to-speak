import hero_kids from '../../public/hero_kids.png'
import Link from 'next/link';

const Hero = () => {
  const whatWeTreat = [
    {
      icon: "🗣️",
      title: "Speech Difficulties"
    },
    {
      icon: "👂",
      title: "Hearing Disorders"
    },
    {
      icon: "🧠",
      title: "Language Disorders"
    },
    {
      icon: "🧩",
      title: "Autism & Down Syndrome"
    },
    {
      icon: "💬",
      title: "Stuttering"
    },
    {
      icon: "👄",
      title: "Articulation Problems"
    },
    {
      icon: "🏥",
      title: "Cleft Palate & Cleft Lip"
    },
    {
      icon: "⚕️",
      title: "Post-Surgical Rehabilitation"
    },
  ];

  return (
    <>
      <section className='relative flex flex-col items-center justify-start min-h-screen text-center p-4 pt-16 pb-32' style={{ backgroundImage: `url(${hero_kids.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <h1 className='text-4xl lg:text-6xl font-bold mb-4 text-gray-800'>Helping Every Child Find Their Voice</h1>
        <p className='text-lg mb-8 text-gray-600'>Fun and effective therapy sessions, based on the latest scientific methods</p>
        <Link
          href="/register"
          className="block text-center px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Register Now
        </Link>
      </section>

      {/* What We Treat */}
      <section className='relative -mt-0 z-10'>
        <div className='bg-teal-500 pt-18 pb-4'>
          <div className='max-w-7xl mx-auto px-4 -mt-32'>
            <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 lg:gap-6'>
              {whatWeTreat.map((condition, index) => (
                <div 
                  key={index}
                  className='group flex flex-col items-center justify-center p-4 lg:p-6 bg-white rounded-full aspect-square shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer'
                >
                  <div className='text-3xl lg:text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300'>
                    {condition.icon}
                  </div>
                  <h3 className='text-[1rem] lg:text-xs font-semibold text-gray-700 text-center leading-tight group-hover:text-teal-500 transition-colors'>
                    {condition.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
          <h2 className='text-4xl font-bold text-white mb-4 text-center mt-12'>What We Treat</h2>
        </div>
      </section>
    </>
  )
}

export default Hero