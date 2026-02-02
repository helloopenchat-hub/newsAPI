import React from 'react';

const Ticker: React.FC = () => {
  return (
    <div className="bg-news-accent text-white overflow-hidden py-2 relative z-40">
      <div className="flex whitespace-nowrap animate-marquee">
        {[1, 2, 3].map((i) => (
            <React.Fragment key={i}>
                <span className="mx-4 font-bold uppercase text-xs tracking-wider flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    BREAKING: Peace talks in Ukraine show progress in Abu Dhabi
                </span>
                <span className="mx-4 font-bold uppercase text-xs tracking-wider flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    MARKETS: Tech rallies on stability expectations
                </span>
                <span className="mx-4 font-bold uppercase text-xs tracking-wider flex items-center">
                    <span className="w-2 h-2 bg-white rounded-full mr-2"></span>
                    WEATHER: Heatwave hits Southern Europe unseasonably
                </span>
            </React.Fragment>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Ticker;