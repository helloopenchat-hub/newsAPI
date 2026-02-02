import React from 'react';
import { GroundingSource } from '../types';
import { ExternalLink } from 'lucide-react';

interface SourcesListProps {
  sources: GroundingSource[];
}

const SourcesList: React.FC<SourcesListProps> = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="bg-gray-50 p-6 md:p-8 rounded-lg mt-12 border border-gray-200">
      <h3 className="font-serif text-lg font-bold mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-news-accent rounded-full"></span>
        Verified Sources & Search
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        This content was generated with the aid of artificial intelligence based on real facts. The following sources were consulted:
      </p>
      <div className="flex flex-wrap gap-3">
        {sources.map((source, index) => (
          <a 
            key={index} 
            href={source.web?.uri} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs bg-white border border-gray-300 px-3 py-1.5 rounded-full text-gray-700 hover:bg-news-black hover:text-white hover:border-news-black transition-colors flex items-center gap-2"
          >
            {source.web?.title || "Unknown Source"}
            <ExternalLink size={10} />
          </a>
        ))}
      </div>
    </div>
  );
};

export default SourcesList;