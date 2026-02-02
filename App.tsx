import React, { useEffect, useState } from 'react';
import NavBar from './components/NavBar';
import Ticker from './components/Ticker';
import NewsCard from './components/NewsCard';
import Footer from './components/Footer';
import SourcesList from './components/SourcesList';
import { NewsItem, GroundingSource } from './types';
import { fetchLatestNews, generateNewsImage } from './services/gemini';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [loading, setLoading] = useState(true);

  // Function to progressively generate images
  const triggerImageGeneration = async (items: NewsItem[]) => {
    // We prioritize generating images for visible/important items first
    // We update the state item by item to show progress
    for (const item of items) {
        if (!item.imagePrompt) continue;
        
        generateNewsImage(item.imagePrompt).then((base64Image) => {
            if (base64Image) {
                setNews(currentNews => 
                    currentNews.map(n => n.id === item.id ? { ...n, imageUrl: base64Image } : n)
                );
            }
        });
        
        // Small delay to prevent rate limiting if necessary, though parallel is often okay for small batches.
        // We let them run in "parallel" by not awaiting inside the loop, 
        // but for smoother UI updates, doing them slightly staggered is nice.
        await new Promise(r => setTimeout(r, 500)); 
    }
  };

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      const { items, groundingSources } = await fetchLatestNews();
      
      if (items.length > 0) {
        setNews(items);
        setSources(groundingSources);
        // Start generation in background
        triggerImageGeneration(items);
      } else {
        // Handle error or empty state if needed
        console.warn("No news fetched.");
      }
      setLoading(false);
    };

    loadNews();
  }, []);

  // Categorize news for layout
  const heroNews = news.find(n => n.priority === 'hero') || news[0];
  const featuredNews = news.filter(n => n.priority === 'featured');
  const standardNews = news.filter(n => n.priority === 'standard');

  if (loading) {
      return (
          <div className="min-h-screen flex flex-col font-sans bg-gray-50">
             <NavBar />
             <div className="flex-grow flex flex-col items-center justify-center p-8 text-center">
                <Loader2 size={48} className="animate-spin text-news-accent mb-4" />
                <h2 className="font-serif text-2xl font-bold text-news-black">Preparing Your Daily Edition</h2>
                <p className="text-gray-500 mt-2">Our AI is analyzing top global headlines and generating exclusive images...</p>
             </div>
             <Footer />
          </div>
      );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <NavBar />
      <Ticker />

      <main className="flex-grow container mx-auto px-4 md:px-6 py-8 md:py-12">
        
        {heroNews && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 lg:gap-8 mb-12">
            {/* Main Hero Story */}
            <div className="lg:col-span-8 min-h-[500px] lg:min-h-[600px] flex">
                <NewsCard item={heroNews} className="w-full" />
            </div>

            {/* Featured Sidebar Column */}
            <div className="lg:col-span-4 flex flex-col gap-6 lg:gap-8 mt-6 lg:mt-0">
                <div className="border-b-4 border-black pb-2 mb-2">
                <h2 className="font-sans font-bold text-sm uppercase tracking-widest text-news-accent">
                    Featured
                </h2>
                </div>
                {featuredNews.map((item) => (
                <NewsCard key={item.id} item={item} className="flex-grow" />
                ))}
                
                {/* Advertisement Placeholder */}
                <div className="bg-gray-100 border border-gray-200 p-8 text-center flex flex-col justify-center items-center text-gray-400 text-xs uppercase tracking-widest h-[200px]">
                <span>Advertisement</span>
                <span className="block mt-2 font-serif text-xl text-gray-300">Space Available</span>
                </div>
            </div>
            </div>
        )}

        {/* Divider */}
        <div className="border-t border-black my-12" />

        {/* Latest News Grid */}
        <section>
          <div className="flex justify-between items-end mb-8">
            <h2 className="font-serif text-3xl font-bold text-news-black">
              Latest News
            </h2>
            <button className="text-news-accent font-bold text-sm uppercase tracking-wider hover:underline">
              View All &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {standardNews.map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Sources Section */}
        <SourcesList sources={sources} />

        {/* Visual Break / Quote Section */}
        <section className="my-16 bg-news-black text-white p-12 md:p-24 text-center">
            <blockquote className="font-serif text-2xl md:text-4xl italic leading-relaxed mb-6">
              "Information is the currency of democracy."
            </blockquote>
            <cite className="font-sans text-sm font-bold tracking-widest text-gray-400 uppercase not-italic">
              — Thomas Jefferson
            </cite>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default App;