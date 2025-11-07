import React, { useState, useEffect, useMemo } from 'react';
import { WOODWORKING_CATEGORIES, EXTERNAL_RESOURCES, MOCK_VIDEO_DATA } from '../constants';
import { generateCategoryInsights } from '../services/geminiService';
import type { SkillCategory, UserVideo, CategoryInsights, Video } from '../types';
import { 
    StarIcon, 
    ArrowTopRightOnSquareIcon, 
    SparklesIcon,
    XMarkIcon,
    LightBulbIcon,
    ChatBubbleLeftRightIcon,
    HandThumbUpIcon,
    UserGroupIcon,
    QueueListIcon
} from './Icons';
import { CommunityVideoCard } from './SkillDetailView';

const InsightsModal: React.FC<{ category: SkillCategory; onClose: () => void; }> = ({ category, onClose }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [insights, setInsights] = useState<CategoryInsights | null>(null);

    useEffect(() => {
        const fetchInsights = async () => {
            setIsLoading(true);
            const videoTitles = MOCK_VIDEO_DATA[category.id]?.map(v => v.title) || [];
            const result = await generateCategoryInsights(category.name, videoTitles);
            setInsights(result);
            setIsLoading(false);
        };
        fetchInsights();
    }, [category]);

    const InsightsSkeleton = () => (
        <div className="space-y-8 animate-pulse">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="space-y-3">
                    <div className="h-6 bg-stone-200 rounded w-1/3"></div>
                    <div className="h-4 bg-stone-200 rounded"></div>
                    <div className="h-4 bg-stone-200 rounded w-5/6"></div>
                    {i === 2 && <div className="h-4 bg-stone-200 rounded w-3/4"></div>}
                </div>
            ))}
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-3 right-3 text-stone-400 hover:text-stone-800">
                    <XMarkIcon className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                    <SparklesIcon className="w-8 h-8 text-amber-600" />
                    <div>
                        <h2 className="text-2xl font-bold text-stone-800">AI Insights</h2>
                        <p className="text-stone-500">Summary for: <span className="font-semibold">{category.name}</span></p>
                    </div>
                </div>

                <div className="mt-6">
                    {isLoading || !insights ? <InsightsSkeleton /> : (
                        <div className="space-y-6 text-stone-700">
                            <div>
                                <h3 className="flex items-center gap-2 font-semibold text-lg text-stone-800 mb-2">
                                    <LightBulbIcon className="w-6 h-6 text-amber-700"/>
                                    Key Learnings
                                </h3>
                                <p className="border-l-4 border-amber-200 pl-4">{insights.keyLearnings}</p>
                            </div>
                            <div>
                                <h3 className="flex items-center gap-2 font-semibold text-lg text-stone-800 mb-2">
                                    <ChatBubbleLeftRightIcon className="w-6 h-6 text-amber-700"/>
                                    Community Sentiment
                                </h3>
                                <p className="border-l-4 border-amber-200 pl-4">{insights.communitySentiment}</p>
                            </div>
                            <div>
                                <h3 className="flex items-center gap-2 font-semibold text-lg text-stone-800 mb-2">
                                    <HandThumbUpIcon className="w-6 h-6 text-amber-700"/>
                                    What Viewers Liked
                                </h3>
                                <ul className="space-y-2 pl-4">
                                    {insights.whatViewersLiked.map((item, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-amber-700 font-bold mr-2 mt-1">&#8227;</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};


interface HomePageProps {
  onSelectCategory: (category: SkillCategory) => void;
  isLoggedIn: boolean;
  communityVideos: UserVideo[];
  onLikeVideo: (id: string) => void;
}

const SkillCategorySelector: React.FC<HomePageProps> = ({ onSelectCategory, isLoggedIn, communityVideos, onLikeVideo }) => {
  const topVideos = [...communityVideos].sort((a, b) => b.likes - a.likes).slice(0, 4);
  const [insightsCategory, setInsightsCategory] = useState<SkillCategory | null>(null);
  const [spotlightCategory, setSpotlightCategory] = useState<SkillCategory | null>(null);
  const [playlistCreator, setPlaylistCreator] = useState<{name: string, videos: Video[]} | null>(null);

  const handleGetInsights = (e: React.MouseEvent, category: SkillCategory) => {
    e.stopPropagation();
    setInsightsCategory(category);
  };
  
  const handleSpotlight = (e: React.MouseEvent, category: SkillCategory) => {
    e.stopPropagation();
    setSpotlightCategory(category);
  };

  const CreatorPlaylistModal: React.FC<{
    creatorData: {name: string, videos: Video[]};
    onClose: () => void;
  }> = ({ creatorData, onClose }) => {
    const { name, videos } = creatorData;
    const playlistUrl = `https://www.youtube.com/watch_videos?video_ids=${videos.map(v => v.id).join(',')}`;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 z-[60] flex items-center justify-center p-4 transition-opacity" onClick={onClose}>
        <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
          <button onClick={onClose} className="absolute top-3 right-3 text-stone-400 hover:text-stone-800">
            <XMarkIcon className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3 mb-4">
            <QueueListIcon className="w-8 h-8 text-amber-600" />
            <div>
              <h2 className="text-2xl font-bold text-stone-800">Playlist for {name}</h2>
              <p className="text-stone-500">A collection of {videos.length} videos from this category.</p>
            </div>
          </div>
          <ul className="divide-y divide-stone-200 h-[300px] overflow-y-auto border-t border-b mb-6">
            {videos.map(video => (
              <li key={video.id} className="p-3 flex gap-4">
                <img src={video.thumbnail} alt={video.title} className="w-24 h-16 object-cover rounded-md flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-sm text-stone-700">{video.title}</h3>
                  <p className="text-xs text-stone-500">{video.channel}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href={playlistUrl} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors shadow-lg text-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M21.58 7.19c-.23-1.6-1.5-2.77-3.04-2.93-3.36-.2-6.73-.2-10.09 0-1.54.16-2.81 1.33-3.04 2.93-.19 1.33-.19 4.21 0 5.54.23 1.6 1.5 2.77 3.04 2.93 3.36.2 6.73.2 10.09 0 1.54-.16 2.81-1.33 3.04-2.93.19-1.33.19-4.21 0-5.54zM9.5 14.5v-5l4.5 2.5-4.5 2.5z" /></svg>
            Open & Save on YouTube
          </a>
        </div>
      </div>
    );
  };
  
  const CreatorSpotlightModal: React.FC<{
    category: SkillCategory;
    onClose: () => void;
  }> = ({ category, onClose }) => {
    const creatorSpotlight = useMemo(() => {
        const videos = MOCK_VIDEO_DATA[category.id] || [];
        if (!videos || videos.length === 0) return [];
        
        const creators: Record<string, Video[]> = videos.reduce((acc, video) => {
          acc[video.channel] = (acc[video.channel] || []);
          acc[video.channel].push(video);
          return acc;
        }, {} as Record<string, Video[]>);

        return Object.entries(creators)
          .map(([name, videos]) => ({ name, videos }))
          .filter(creator => creator.videos.length > 1)
          .sort((a, b) => b.videos.length - a.videos.length);
    }, [category]);
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-3 right-3 text-stone-400 hover:text-stone-800">
                    <XMarkIcon className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                    <UserGroupIcon className="w-8 h-8 text-amber-600" />
                    <div>
                        <h2 className="text-2xl font-bold text-stone-800">Creator Spotlight</h2>
                        <p className="text-stone-500">Top contributors for: <span className="font-semibold">{category.name}</span></p>
                    </div>
                </div>
                
                {creatorSpotlight.length > 0 ? (
                    <div className="space-y-4 mt-6 max-h-[60vh] overflow-y-auto">
                        {creatorSpotlight.map((creator) => (
                            <div key={creator.name} className="flex items-center justify-between bg-stone-50 p-4 rounded-md border border-stone-200">
                                <div>
                                    <h4 className="font-bold text-stone-800">{creator.name}</h4>
                                    <p className="text-sm text-stone-500">{creator.videos.length} videos in this category</p>
                                </div>
                                <button
                                    onClick={() => setPlaylistCreator(creator)}
                                    className="flex items-center justify-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 font-semibold rounded-md hover:bg-amber-200 transition-colors shadow-sm text-sm"
                                >
                                    <QueueListIcon className="w-5 h-5" />
                                    Create Playlist
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10 px-4 border-2 border-dashed border-stone-300 rounded-lg mt-6">
                        <h4 className="text-lg font-semibold text-stone-700">No Prolific Creators Here Yet</h4>
                        <p className="text-stone-500 mt-1 max-w-sm mx-auto">We couldn't find any creators with multiple videos in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
  };


  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Community Spotlight */}
      <div className="mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl text-center">
            <StarIcon className="w-10 h-10 inline-block text-amber-500 mb-2" /> Community Spotlight
          </h2>
          <p className="mt-4 text-lg text-stone-600 max-w-2xl mx-auto text-center">
            Check out the top-rated tips and projects shared by your fellow woodworkers.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {topVideos.map(video => (
                  <CommunityVideoCard
                      key={video.id}
                      video={video}
                      isLoggedIn={isLoggedIn}
                      onLike={onLikeVideo}
                  />
              ))}
          </div>
      </div>
      
      {/* Call to Action */}
      <div className="my-16 bg-amber-700 text-white rounded-lg p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold">Join the Community Workshop</h3>
            <p className="mt-2 text-amber-100 max-w-2xl">
              Your experience is valuable. Share videos of your projects, comment with your wisdom, and help shape this library of woodworking knowledge for everyone.
            </p>
          </div>
           <button 
              className="bg-white text-amber-800 font-bold py-3 px-6 rounded-md shadow-md hover:bg-amber-50 transition-transform transform hover:scale-105 flex-shrink-0"
              onClick={() => document.getElementById('skill-categories')?.scrollIntoView({ behavior: 'smooth' })}>
                {isLoggedIn ? 'Find a Skill to Contribute' : 'Login to Contribute'}
            </button>
      </div>

      {/* Skill Categories */}
      <div className="text-center mb-12" id="skill-categories">
        <h2 className="text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl">
          Learn & Grow with the Community
        </h2>
        <p className="mt-4 text-lg text-stone-600 max-w-2xl mx-auto">
          Dive into curated learning paths, and enhance your craft by sharing your own projects and insights.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {WOODWORKING_CATEGORIES.map((category) => (
            <div
                key={category.id}
                className="group relative flex flex-col overflow-hidden rounded-lg bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
                <div onClick={() => onSelectCategory(category)} className="p-6 flex flex-col items-center text-center flex-grow cursor-pointer">
                    <div className="mb-4 rounded-full bg-amber-100 p-4 transition-colors duration-300 group-hover:bg-amber-700">
                        <category.icon className="h-10 w-10 text-amber-700 transition-colors duration-300 group-hover:text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-stone-900">{category.name}</h3>
                    <p className="mt-2 text-sm text-stone-500">{category.description}</p>
                </div>
                <div className="px-4 pb-4 mt-auto border-t border-stone-200 pt-4 bg-stone-50/50 flex items-center justify-center gap-2">
                    <button 
                        onClick={(e) => handleGetInsights(e, category)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-amber-50 text-amber-800 font-semibold rounded-md hover:bg-amber-100 transition-colors shadow-sm text-sm"
                    >
                        <SparklesIcon className="w-5 h-5" />
                        AI Insights
                    </button>
                    <button 
                        onClick={(e) => handleSpotlight(e, category)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-stone-100 text-stone-800 font-semibold rounded-md hover:bg-stone-200 transition-colors shadow-sm text-sm"
                    >
                        <UserGroupIcon className="w-5 h-5" />
                        Creators
                    </button>
                </div>
                <div className="absolute bottom-0 h-1 w-full bg-amber-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
            </div>
        ))}
      </div>

      {/* External Resources Section */}
      <div className="mt-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-stone-800 sm:text-4xl">
                Expand Your Horizons
            </h2>
            <p className="mt-4 text-lg text-stone-600 max-w-2xl mx-auto">
                Discover more learning opportunities from other popular platforms across the web.
            </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EXTERNAL_RESOURCES.map((resource) => (
                <a
                    key={resource.name}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                >
                    <img src={resource.logo} alt={`${resource.name} logo`} className="h-16 w-16 rounded-full mb-4 object-cover" />
                    <h3 className="text-lg font-semibold text-stone-900">{resource.name}</h3>
                    <p className="mt-2 text-sm text-stone-500 flex-grow">{resource.description}</p>
                    <div className="mt-4 flex items-center text-amber-700 font-semibold group-hover:underline">
                        Visit Site
                        <ArrowTopRightOnSquareIcon className="ml-2 h-4 w-4" />
                    </div>
                </a>
            ))}
        </div>
    </div>
    {insightsCategory && (
        <InsightsModal 
            category={insightsCategory} 
            onClose={() => setInsightsCategory(null)} 
        />
    )}
    {spotlightCategory && (
        <CreatorSpotlightModal 
            category={spotlightCategory} 
            onClose={() => setSpotlightCategory(null)} 
        />
    )}
    {playlistCreator && (
        <CreatorPlaylistModal
            creatorData={playlistCreator}
            onClose={() => setPlaylistCreator(null)}
        />
    )}
    </div>
  );
};

export default SkillCategorySelector;