import React from 'react';

const Projectcard = ({ number, title, description, link }) => {
  return (
    
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="group relative block w-full max-w-xl cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0a0f14]/50 p-8 transition-all duration-500 hover:-translate-y-2"
    >
      
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#b89785] to-[#6e4479] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">
            
            {number < 10 ? `0${number}` : number}. {title}
          </h2>
          
         
          <span className="text-3xl text-white transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
            ↗
          </span>
        </div>

        <p className="text-lg text-gray-400 transition-colors duration-300 group-hover:text-white/90">
          {description}
        </p>
      </div>
    </a>
  );
};

export default Projectcard;