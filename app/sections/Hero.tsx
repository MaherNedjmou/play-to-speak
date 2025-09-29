import hero_kids from '../../public/hero_kids.png'

const Hero = () => {
  const services = [
    {
      icon: "🗣️",
      title: "Speech and Language"
    },
    {
      icon: "🧠",
      title: "Psychology"
    },
    {
      icon: "🏥",
      title: "Occupational Therapy"
    },
    {
      icon: "🤸",
      title: "Physiotherapy"
    },
    {
      icon: "👨‍👩‍👧",
      title: "Special Education Therapy"
    },
    {
      icon: "👂",
      title: "Audiology"
    },
    {
      icon: "👶",
      title: "Programmes"
    },
    {
      icon: "🏠",
      title: "Home Service"
    }
  ];

  return (
    <>
      <section className='relative flex flex-col items-center justify-start min-h-screen text-center p-4 pt-16 pb-32' style={{ backgroundImage: `url(${hero_kids.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <h1 className='text-4xl lg:text-6xl font-bold mb-4 text-gray-800'>Exceptional Care for Exceptional Kids</h1>
        <p className='text-lg mb-8 text-gray-600'>Expert speech and hearing care. Schedule your visit today!</p>
        <button
          className='mt-6 px-6 py-3 bg-amber-500 text-white rounded hover:bg-amber-600 hover:cursor-pointer transition'
        >
          Book Appointment
        </button>
      </section>

      {/* Services Section - Overlapping */}
      <section className='relative -mt-0 z-10'>
        <div className='bg-amber-500 pt-18 pb-4'>
          <div className='max-w-7xl mx-auto px-4 -mt-32'>
            <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 lg:gap-6'>
              {services.map((service, index) => (
                <div 
                  key={index}
                  className='group flex flex-col items-center justify-center p-4 lg:p-6 bg-white rounded-full aspect-square shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer'
                >
                  <div className='text-3xl lg:text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300'>
                    {service.icon}
                  </div>
                  <h3 className='text-[10px] lg:text-xs font-semibold text-gray-700 text-center leading-tight group-hover:text-amber-600 transition-colors'>
                    {service.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
          <h2 className='text-4xl font-bold text-white mb-4 text-center mt-12'>Our Services</h2>
        </div>
      </section>
    </>
  )
}

export default Hero