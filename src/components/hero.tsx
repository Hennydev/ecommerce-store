const Hero = () => {
  return (
    <section className="relative w-full bg-[#EB8287] overflow-hidden">
      
      <div className="flex flex-col md:flex-row items-center min-h-[500px] md:min-h-[600px]">
        
        {/* Image Section */}
        <div className="relative w-full md:w-1/2 h-[300px] md:h-full">
          <img
            src="/asset/hero.jpg"
            alt="Hero"
            className="h-full w-full object-cover object-left contrast-110 brightness-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EB8287] via-transparent to-[#EB8287]" />
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start justify-center text-center md:text-left px-6 md:px-12 py-10 md:py-0">
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold uppercase text-black">
            Hot Sales 30% off
          </h1>

          <p className="mt-6 max-w-md text-base sm:text-lg md:text-2xl font-semibold text-gray-800/80">
            Discover our exclusive collection of trendy fashion items.
          </p>

          <button className="mt-8 py-3 px-8 md:py-5 md:px-14 text-base md:text-xl font-semibold bg-purple-600 text-white transition-colors hover:bg-purple-700 rounded-md">
            Shop Now
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;