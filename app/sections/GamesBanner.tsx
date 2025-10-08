import games_banner from '../../public/games_banner.png'

const GamesBanner = () => {
  return (
    <div className='relative w-full h-[200px] lg:h-[500px] overflow-hidden'>
        <img className='w-full h-full object-cover  ' src={games_banner.src} alt="Banner" />
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/40 to-transparent"></div>
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center'>
          <h1 className='text-3xl md:text-6xl font-bold mb-4 text-gray-800'>الألعاب</h1>
        </div>
    </div>
  )
}

export default GamesBanner