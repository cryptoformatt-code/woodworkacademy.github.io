// FIX: Combined React imports into a single line to fix syntax error.
import React, { useState, useEffect, useMemo } from 'react';
import { generateSkillContent, generateSkillBlueprint } from '../services/geminiService';
import { MOCK_VIDEO_DATA } from '../constants';
import type { SkillCategory, Video, SkillContent, UserComment, SkillBlueprint, UserVideo } from '../types';
import {
  ArrowLeftIcon,
  HeartIcon,
  BookmarkIcon,
  PlusCircleIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  LightBulbIcon,
  CheckCircleIcon,
  ChatBubbleLeftRightIcon,
  ToolboxIcon,
  ListBulletIcon,
  ExclamationTriangleIcon,
  CloudArrowUpIcon,
  HandThumbUpIcon,
  QueueListIcon,
  XMarkIcon,
} from './Icons';

interface SkillDetailViewProps {
  skill: SkillCategory;
  isLoggedIn: boolean;
  onBack: () => void;
  communityVideos: UserVideo[];
  onLikeVideo: (id: string) => void;
  onAddVideo: (video: UserVideo) => void;
}

const SummaryCardSkeleton: React.FC = () => (
    <div className="animate-pulse bg-white p-6 rounded-lg shadow-md space-y-4">
        <div className="h-6 bg-stone-200 rounded w-1/3"></div>
        <div className="space-y-2">
            <div className="h-4 bg-stone-200 rounded"></div>
            <div className="h-4 bg-stone-200 rounded w-5/6"></div>
        </div>
        <div className="h-5 bg-stone-200 rounded w-1/4 mt-4"></div>
        <div className="space-y-2">
            <div className="h-4 bg-stone-200 rounded"></div>
            <div className="h-4 bg-stone-200 rounded"></div>
            <div className="h-4 bg-stone-200 rounded w-3/4"></div>
        </div>
    </div>
);

const BlueprintCardSkeleton: React.FC = () => (
    <div className="animate-pulse bg-white p-6 rounded-lg shadow-md space-y-4">
        <div className="h-6 bg-stone-200 rounded w-1/2"></div>
        <div className="space-y-3 mt-4">
            <div className="h-10 bg-stone-200 rounded"></div>
            <div className="h-10 bg-stone-200 rounded"></div>
            <div className="h-10 bg-stone-200 rounded"></div>
        </div>
    </div>
);

// FIX: Changed icon prop type from JSX.Element to React.ReactElement to resolve JSX namespace issue.
const AccordionItem: React.FC<{ title: string; icon: React.ReactElement; children: React.ReactNode, defaultOpen?: boolean }> = ({ title, icon, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border-b border-stone-200 last:border-b-0">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 text-left font-semibold text-stone-700 hover:bg-stone-50 transition-colors">
                <span className="flex items-center gap-3">
                    {React.cloneElement(icon, { className: "w-6 h-6 text-amber-700" })}
                    {title}
                </span>
                <span className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                    <ArrowDownIcon className="w-5 h-5" />
                </span>
            </button>
            {isOpen && (
                <div className="p-4 bg-stone-50 text-sm">
                    {children}
                </div>
            )}
        </div>
    );
};

const UploadVideoModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { youtubeUrl: string; title: string; description: string }) => void;
}> = ({ isOpen, onClose, onSubmit }) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!youtubeUrl.trim() || !title.trim()) {
        alert("Please provide a YouTube URL and a title.");
        return;
    }
    onSubmit({ youtubeUrl, title, description });
    // Reset form
    setYoutubeUrl('');
    setTitle('');
    setDescription('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg relative animate-fade-in-up" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 text-stone-400 hover:text-stone-800">
          <XMarkIcon className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold text-stone-800 mb-4">Share Your Knowledge</h2>
        <p className="text-stone-500 mb-6 text-sm">Submit a YouTube link to a video you've made. It could be a project showcase, a quick tip, or a tool review.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="youtubeUrl" className="block text-sm font-medium text-stone-700">YouTube Video URL</label>
            <input type="url" id="youtubeUrl" value={youtubeUrl} onChange={e => setYoutubeUrl(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm placeholder-stone-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm" placeholder="https://www.youtube.com/watch?v=..."/>
          </div>
           <div>
            <label htmlFor="title" className="block text-sm font-medium text-stone-700">Video Title</label>
            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm placeholder-stone-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm" placeholder="e.g., My Tip for Sharpening Chisels"/>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-stone-700">Brief Description</label>
             <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 block w-full px-3 py-2 border border-stone-300 rounded-md shadow-sm placeholder-stone-400 focus:outline-none focus:ring-amber-500 focus:border-amber-500 sm:text-sm" placeholder="e.g., A quick look at how I get a razor-sharp edge using a simple jig."></textarea>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold rounded-md shadow-sm bg-stone-100 text-stone-800 hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-semibold rounded-md shadow-sm bg-amber-700 text-white hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600">Submit Video</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const CommunityVideoCard: React.FC<{
  video: UserVideo;
  onLike: (id: string) => void;
  isLoggedIn: boolean;
}> = ({ video, onLike, isLoggedIn }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-stone-200 flex flex-col transition-shadow hover:shadow-lg h-full">
      <a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer" className="block relative">
        <img src={video.thumbnail} alt={video.title} className="w-full h-40 object-cover"/>
        <div className="absolute top-2 right-2 bg-amber-700 text-white text-xs font-bold px-2 py-1 rounded-full">{video.skillCategoryName}</div>
      </a>
      <div className="p-4 flex flex-col flex-grow">
        <h4 className="font-bold text-stone-800 text-md">{video.title}</h4>
        <p className="text-sm text-stone-600 mt-2 flex-grow">{video.description}</p>
      </div>
       <div className="p-3 mt-auto bg-stone-50 border-t border-stone-200 flex justify-between items-center">
        <p className="text-xs text-stone-500">By: <span className="font-semibold text-stone-700">{video.uploaderName}</span></p>
        <button
          onClick={() => onLike(video.id)}
          disabled={!isLoggedIn}
          className="flex items-center gap-1.5 text-sm text-stone-600 hover:text-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label={`Like video by ${video.uploaderName}`}
        >
          <HandThumbUpIcon className="w-5 h-5" />
          <span className="font-semibold">{video.likes}</span>
        </button>
      </div>
    </div>
  );
};


const SkillDetailView: React.FC<SkillDetailViewProps> = ({ skill, isLoggedIn, onBack, communityVideos, onLikeVideo, onAddVideo }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [skillContent, setSkillContent] = useState<SkillContent | null>(null);
  const [skillBlueprint, setSkillBlueprint] = useState<SkillBlueprint | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [playlistCreator, setPlaylistCreator] = useState<{name: string, videos: Video[]} | null>(null);
  
  // Simulated user interaction state
  const [isFavorited, setIsFavorited] = useState(false);
  const [vote, setVote] = useState<null | 'up' | 'down'>(null);
  const [userComments, setUserComments] = useState<UserComment[]>([]);
  const [newComment, setNewComment] = useState('');

  const CreatorPlaylistModal: React.FC<{
    creatorData: {name: string, videos: Video[]};
    onClose: () => void;
  }> = ({ creatorData, onClose }) => {
    const { name, videos } = creatorData;
    
    const playlistUrl = `https://www.youtube.com/watch_videos?video_ids=${videos.map(v => v.id).join(',')}`;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity" onClick={onClose}>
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
          
          <a 
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white font-bold rounded-md hover:bg-red-700 transition-colors shadow-lg text-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M21.58 7.19c-.23-1.6-1.5-2.77-3.04-2.93-3.36-.2-6.73-.2-10.09 0-1.54.16-2.81 1.33-3.04 2.93-.19 1.33-.19 4.21 0 5.54.23 1.6 1.5 2.77 3.04 2.93 3.36.2 6.73.2 10.09 0 1.54-.16 2.81-1.33 3.04-2.93.19-1.33.19-4.21 0-5.54zM9.5 14.5v-5l4.5 2.5-4.5 2.5z" /></svg>
            Open & Save on YouTube
          </a>
        </div>
      </div>
    );
  };

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      
      const [content, blueprint] = await Promise.all([
        generateSkillContent(skill.name),
        generateSkillBlueprint(skill.name)
      ]);

      setSkillContent(content);
      setSkillBlueprint(blueprint);

      const videoData = MOCK_VIDEO_DATA[skill.id] || [];
      setVideos(videoData);
      if (videoData.length > 0) {
        setActiveVideo(videoData[0]);
      }

      setIsLoading(false);
    };

    fetchContent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skill]);

  const creatorSpotlight = useMemo(() => {
    if (!videos || videos.length === 0) {
      return [];
    }
    const creators: Record<string, Video[]> = videos.reduce((acc, video) => {
      acc[video.channel] = (acc[video.channel] || []);
      acc[video.channel].push(video);
      return acc;
    }, {} as Record<string, Video[]>);

    return Object.entries(creators)
      .map(([name, videos]) => ({ name, videos }))
      .filter(creator => creator.videos.length > 1)
      .sort((a, b) => b.videos.length - a.videos.length);
  }, [videos]);


  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && isLoggedIn) {
        const comment: UserComment = {
            id: Date.now(),
            author: 'Hobbyist Woodworker',
            text: newComment,
            avatar: 'https://i.pravatar.cc/40?u=hobbyist'
        };
      setUserComments([comment, ...userComments]);
      setNewComment('');
    }
  };

  const handleUploadSubmit = ({ youtubeUrl, title, description }: { youtubeUrl: string; title: string; description: string }) => {
    const youtubeIdMatch = youtubeUrl.match(/(?:v=)([^&?]+)/) || youtubeUrl.match(/(?:youtu.be\/)([^&?]+)/);
    const youtubeId = youtubeIdMatch ? youtubeIdMatch[1] : 'o-YBDTqX_ZU'; // Fallback video
    
    const newVideo: UserVideo = {
        id: `comm_${Date.now()}`,
        youtubeId,
        title,
        description,
        uploaderName: 'You!',
        likes: 0,
        thumbnail: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
        skillCategoryId: skill.id,
        skillCategoryName: skill.name,
    };

    onAddVideo(newVideo);
    setIsUploadModalOpen(false);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={onBack} className="flex items-center gap-2 text-amber-800 font-semibold hover:text-amber-900 mb-6 transition-colors">
        <ArrowLeftIcon className="w-5 h-5" />
        Back to Skills
      </button>

      <div className="lg:grid lg:grid-cols-3 lg:gap-8">
        {/* Left column: Video List */}
        <div className="lg:col-span-1 mb-8 lg:mb-0">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-4 bg-stone-50 border-b border-stone-200">
              <h2 className="text-xl font-bold text-stone-800">{skill.name} Playlist</h2>
              <p className="text-sm text-stone-500">Curated videos to master this skill</p>
            </div>
            <ul className="divide-y divide-stone-200 h-[600px] overflow-y-auto">
              {videos.map(video => (
                <li key={video.id} onClick={() => setActiveVideo(video)} className={`p-4 flex gap-4 cursor-pointer transition-colors ${activeVideo?.id === video.id ? 'bg-amber-50' : 'hover:bg-stone-50'}`}>
                  <img src={video.thumbnail} alt={video.title} className="w-24 h-16 object-cover rounded-md flex-shrink-0" />
                  <div>
                    <h3 className={`font-semibold text-sm ${activeVideo?.id === video.id ? 'text-amber-800' : 'text-stone-700'}`}>{video.title}</h3>
                    <p className="text-xs text-stone-500">{video.channel}</p>
                  </div>
                  {isLoggedIn && (
                    <div className="ml-auto flex flex-col space-y-2">
                        <HeartIcon className="w-5 h-5 text-stone-400 hover:text-red-500"/>
                        <PlusCircleIcon className="w-5 h-5 text-stone-400 hover:text-blue-500"/>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column: Player, Summaries, Actions */}
        <div className="lg:col-span-2 space-y-8">
          {/* Video Player */}
          {activeVideo && (
            <div className="aspect-video bg-black rounded-lg shadow-lg overflow-hidden">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${activeVideo.id}`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          )}

          {/* User Actions */}
           <div className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
                <div>
                    <h3 className="font-bold text-lg text-stone-800">{activeVideo?.title}</h3>
                    <p className="text-sm text-stone-500">{activeVideo?.channel}</p>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => setVote('up')} disabled={!isLoggedIn} className={`p-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${vote === 'up' ? 'bg-green-100 text-green-600' : 'hover:bg-stone-100'}`}>
                        <ArrowUpIcon className="w-6 h-6"/>
                    </button>
                     <button onClick={() => setVote('down')} disabled={!isLoggedIn} className={`p-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${vote === 'down' ? 'bg-red-100 text-red-600' : 'hover:bg-stone-100'}`}>
                        <ArrowDownIcon className="w-6 h-6"/>
                    </button>
                    <button onClick={() => setIsFavorited(!isFavorited)} disabled={!isLoggedIn} className={`p-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${isFavorited ? 'text-red-500' : 'text-stone-500 hover:text-red-500'}`}>
                        <HeartIcon className={`w-6 h-6 ${isFavorited ? 'fill-current' : 'fill-none'}`}/>
                    </button>
                    <button disabled={!isLoggedIn} className="p-2 rounded-full text-stone-500 hover:text-amber-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        <BookmarkIcon className="w-6 h-6"/>
                    </button>
                </div>
           </div>

          {/* AI Summary Card */}
          {isLoading ? <SummaryCardSkeleton /> : skillContent && (
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-stone-800 mb-4">{skill.name}: AI-Generated Guide</h3>
                <p className="text-stone-600 mb-6 border-l-4 border-amber-500 pl-4 italic">{skillContent.summary}</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="flex items-center gap-2 font-semibold text-lg text-stone-700 mb-3">
                            <CheckCircleIcon className="w-6 h-6 text-amber-700" />
                            Key Topics to Master
                        </h4>
                        <ul className="space-y-2">
                        {skillContent.keyTopics.map((topic, index) => (
                            <li key={index} className="flex items-start">
                            <span className="text-amber-700 font-bold mr-2 mt-1">&#8227;</span>
                            <span className="text-stone-600">{topic}</span>
                            </li>
                        ))}
                        </ul>
                    </div>
                     <div>
                        <h4 className="flex items-center gap-2 font-semibold text-lg text-stone-700 mb-3">
                            <LightBulbIcon className="w-6 h-6 text-amber-700" />
                            Community Wisdom
                        </h4>
                        <div className="space-y-3">
                        {skillContent.commentHighlights.map((highlight, index) => (
                             <div key={index} className="flex items-start gap-3 bg-amber-50 p-3 rounded-md">
                                <LightBulbIcon className="w-8 h-8 text-amber-600 flex-shrink-0 mt-1" />
                                <p className="text-stone-700 text-sm">{highlight}</p>
                            </div>
                        ))}
                        </div>
                    </div>
                </div>
            </div>
          )}

          {/* Skill Blueprint Card */}
          {isLoading ? <BlueprintCardSkeleton /> : skillBlueprint && (
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-stone-800 mb-4">Skill Blueprint</h3>
              <div className="rounded-md border border-stone-200 overflow-hidden">
                <AccordionItem title="Tools & Materials" icon={<ToolboxIcon />} defaultOpen>
                    <ul className="space-y-3">
                        {skillBlueprint.toolsAndMaterials.map((item, i) => (
                            <li key={i} className="text-stone-600">
                                <span className="font-semibold text-stone-800">{item.name}:</span> {item.description}
                            </li>
                        ))}
                    </ul>
                </AccordionItem>
                <AccordionItem title="Step-by-Step Guide" icon={<ListBulletIcon />}>
                    <ol className="space-y-4">
                        {skillBlueprint.stepByStepGuide.map((step, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div className="flex-shrink-0 bg-amber-700 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm mt-1">{i + 1}</div>
                                <div>
                                    <h5 className="font-semibold text-stone-800">{step.name}</h5>
                                    <p className="text-stone-600">{step.description}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </AccordionItem>
                <AccordionItem title="Safety Precautions" icon={<ExclamationTriangleIcon />}>
                    <ul className="space-y-2">
                        {skillBlueprint.safetyPrecautions.map((tip, i) => (
                            <li key={i} className="flex items-center gap-2 text-red-800 bg-red-50 p-2 rounded-md font-medium">
                                <ExclamationTriangleIcon className="w-5 h-5 text-red-600 flex-shrink-0" />
                                {tip}
                            </li>
                        ))}
                    </ul>
                </AccordionItem>
              </div>
            </div>
          )}

          {/* Creator Spotlight Section */}
          {creatorSpotlight.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-stone-800 mb-4">Creator Spotlight</h3>
                <p className="text-stone-600 mb-6">
                    Check out these creators who have multiple videos on {skill.name}.
                </p>
                <div className="space-y-4">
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
            </div>
          )}

          {/* Community Showcase Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-stone-800">
                      From the Community's Workbench
                  </h3>
                  {isLoggedIn && (
                      <button
                          onClick={() => setIsUploadModalOpen(true)}
                          className="mt-3 sm:mt-0 flex items-center justify-center gap-2 px-4 py-2 bg-amber-700 text-white font-semibold rounded-md hover:bg-amber-800 transition-colors shadow-sm"
                      >
                          <CloudArrowUpIcon className="w-5 h-5" />
                          Share Your Work
                      </button>
                  )}
              </div>
              <p className="text-stone-600 mb-6">
                  Discover tips, tricks, and alternate methods shared by fellow woodworkers.
              </p>

              {communityVideos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {communityVideos.map(video => (
                          <CommunityVideoCard 
                              key={video.id} 
                              video={video}
                              onLike={onLikeVideo}
                              isLoggedIn={isLoggedIn}
                          />
                      ))}
                  </div>
              ) : (
                  <div className="text-center py-8 px-4 border-2 border-dashed border-stone-300 rounded-lg">
                      <h4 className="text-lg font-semibold text-stone-700">Nothing Here Yet</h4>
                      <p className="text-stone-500 mt-1">Be the first to share a video for this skill!</p>
                  </div>
              )}
          </div>

          {/* Comments Section */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="flex items-center gap-2 text-xl font-bold text-stone-800 mb-4">
                <ChatBubbleLeftRightIcon className="w-6 h-6 text-amber-700"/>
                Personal Notes & Community Comments
            </h3>
            {isLoggedIn ? (
                <form onSubmit={handleAddComment} className="mb-6">
                    <textarea 
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="w-full p-2 border border-stone-300 rounded-md focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        rows={3}
                        placeholder="Add your own notes, tips, or questions..."
                    />
                    <button type="submit" className="mt-2 px-4 py-2 bg-amber-700 text-white font-semibold rounded-md hover:bg-amber-800 transition-colors disabled:bg-stone-400" disabled={!newComment.trim()}>
                        Add Note
                    </button>
                </form>
            ) : <p className="text-stone-500 mb-6 text-center bg-stone-50 p-4 rounded-md">Please log in to add notes or comments.</p>}

            <div className="space-y-4">
                {userComments.map(comment => (
                    <div key={comment.id} className="flex items-start gap-3">
                        <img src={comment.avatar} alt="user avatar" className="w-10 h-10 rounded-full" />
                        <div className="bg-stone-50 p-3 rounded-lg flex-1">
                            <p className="font-semibold text-sm text-stone-800">{comment.author}</p>
                            <p className="text-stone-600">{comment.text}</p>
                        </div>
                    </div>
                ))}
                {userComments.length === 0 && <p className="text-stone-500 text-center">No notes yet. Be the first to add one!</p>}
            </div>
          </div>
        </div>
      </div>
      <UploadVideoModal 
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          onSubmit={handleUploadSubmit}
      />
      {playlistCreator && (
        <CreatorPlaylistModal
            creatorData={playlistCreator}
            onClose={() => setPlaylistCreator(null)}
        />
      )}
    </div>
  );
};

export default SkillDetailView;