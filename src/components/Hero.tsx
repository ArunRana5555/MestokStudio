import React from 'react';
import { useState, useEffect } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import bannerImage1 from '../assets/Banner.jpg'; // Adjust the path as necessary
import bannerImage2 from '../assets/Banner2.jpg'; 
import bannerImage3 from '../assets/Banner3.jpg';
import bannerImage4 from '../assets/Banner4.jpg';

const Hero = () => {

    const images = [bannerImage1,bannerImage2, bannerImage3, bannerImage4];
   const [currentIndex, setCurrentIndex] = useState(0);
   const [animateKey, setAnimateKey] = useState(0);

 useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      setAnimateKey((prev) => prev + 1); // trigger animation reset
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);




  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
     <div className="absolute inset-0 overflow-hidden">
      <div
        key={animateKey} // force animation restart
        className="w-full h-full transition-transform duration-[3000ms] ease-out scale-100 animate-zoomEffect"
        style={{
          backgroundImage: `url(${images[currentIndex]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>
    </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Flavor Your
            <span className="block text-amber-300">Perfect Moment</span>
          </h1>
          
          {/* <p className="text-xl sm:text-2xl text-amber-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover our premium collection of artisanal syrups and flavors that transform ordinary drinks into extraordinary experiences.
          </p> */}

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button onClick={() => window.location.href = '#products'} className="group bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              Shop Now
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            
            <button onClick={() => window.location.href = '#about'} className="group flex items-center gap-3 text-white hover:text-amber-300 transition-colors duration-300">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-amber-600/30 transition-colors duration-300">
                <Play className="h-6 w-6 ml-1" />
              </div>
              <span className="font-medium">Watch Our Story</span>
            </button>
          </div>

          {/* Stats */}
          {/* <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">150+</div>
              <div className="text-amber-200 text-sm lg:text-base">Flavors Available</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-amber-200 text-sm lg:text-base">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">1M+</div>
              <div className="text-amber-200 text-sm lg:text-base">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">100+</div>
              <div className="text-amber-200 text-sm lg:text-base">Countries Served</div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;