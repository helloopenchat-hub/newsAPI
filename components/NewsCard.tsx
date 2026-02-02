import React, { useState } from 'react';
import { NewsItem } from '../types';
import { Clock, ArrowUpRight, Image as ImageIcon } from 'lucide-react';

interface NewsCardProps {
  item: NewsItem;
  className?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ item, className = "" }) => {
  const isHero = item.priority === 'hero';
  const isFeatured = item.priority === 'featured';
  const [imgError, setImgError] = useState(false);
  
  // Logic: Use generated imageUrl if available. 
  // Fallback to picsum using seed if imageUrl is missing (not yet generated) or error.
  // Note: Since generation is async, item.imageUrl might appear later.
  
  const hasGeneratedImage = !!item.imageUrl;
  const displayImage = hasGeneratedImage && !imgError 
    ? item.imageUrl 
    : `https://picsum.photos/seed/${item.imageSeed}/${isHero ? '1200/800' : '800/600'}`;

  // If we are waiting for a generated image (no url yet), we can show the fallback 
  // OR show a "Generating..." state if we want to be explicit. 
  // For this design, we'll show the fallback until the high-quality one pops in, 
  // to prevent white space.

  if (isHero) {
    return (
      <article className={`group cursor-pointer relative overflow-hidden bg-black text-white ${className}`}>
        {/* Image Container */}
        <div className="absolute inset-0 w-full h-full">
            <img 
            src={displayImage} 
            alt={item.title} 
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 ${hasGeneratedImage ? 'animate-fade-in' : ''}`}
            />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        <div className="relative h-full flex flex-col justify-end p-6 md:p-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-news-accent text-white text-xs font-bold px-2 py-1 uppercase tracking-widest">
              Global Headline
            </span>
            <span className="text-gray-300 text-xs uppercase tracking-wide flex items-center gap-1">
              <Clock size={12} /> {item.readTime}
            </span>
            {!hasGeneratedImage && (
                <span className="text-xs text-gray-400 border border-gray-600 px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                    <ImageIcon size={10} /> Generating AI Image...
                </span>
            )}
          </div>
          
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 group-hover:underline decoration-2 underline-offset-4">
            {item.title}
          </h2>
          
          <p className="font-sans text-gray-200 text-lg md:text-xl max-w-3xl leading-relaxed mb-6 line-clamp-3 md:line-clamp-none">
            {item.summary}
          </p>
          
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-400">
            <span>{item.source}</span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span>{item.category}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={`group cursor-pointer flex flex-col h-full bg-white border border-transparent hover:border-gray-200 transition-all hover:shadow-lg ${className}`}>
      <div className={`relative overflow-hidden bg-gray-100 ${isFeatured ? 'aspect-video' : 'aspect-[3/2]'}`}>
        <img 
          src={displayImage} 
          alt={item.title} 
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${hasGeneratedImage ? 'animate-fade-in' : ''}`}
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <ArrowUpRight size={16} />
        </div>
        {!hasGeneratedImage && (
            <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded backdrop-blur-sm animate-pulse">
                Generating Image...
            </div>
        )}
      </div>
      
      <div className="flex flex-col flex-grow p-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-news-accent text-xs font-bold uppercase tracking-wider">
            {item.category}
          </span>
          <span className="text-gray-400 text-xs flex items-center gap-1">
            {item.readTime}
          </span>
        </div>
        
        <h3 className={`font-serif font-bold text-news-black mb-3 group-hover:text-news-accent transition-colors ${isFeatured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
          {item.title}
        </h3>
        
        <p className="font-sans text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
          {item.summary}
        </p>
        
        <div className="pt-4 mt-auto border-t border-gray-100 text-xs text-gray-500 font-medium uppercase tracking-wide">
          {item.source}
        </div>
      </div>
    </article>
  );
};

export default NewsCard;