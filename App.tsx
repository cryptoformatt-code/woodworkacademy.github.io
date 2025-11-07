import React, { useState } from 'react';
import Header from './components/Header';
import SkillCategorySelector from './components/SkillCategorySelector';
import SkillDetailView from './components/SkillDetailView';
import type { SkillCategory, UserVideo } from './types';
import { MOCK_COMMUNITY_VIDEO_DATA } from './constants';
import YouTubeAgent from './components/YouTubeAgent';

const App: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<SkillCategory | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [communityVideos, setCommunityVideos] = useState<UserVideo[]>(MOCK_COMMUNITY_VIDEO_DATA);

  const handleSelectCategory = (category: SkillCategory) => {
    setSelectedSkill(category);
  };

  const handleBack = () => {
    setSelectedSkill(null);
  };

  const handleLikeCommunityVideo = (videoId: string) => {
    setCommunityVideos(prevVideos => 
        prevVideos.map(video => 
            video.id === videoId ? { ...video, likes: video.likes + 1 } : video
        )
    );
  };

  const handleAddCommunityVideo = (video: UserVideo) => {
    setCommunityVideos(prev => [video, ...prev]);
  };


  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-800">
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <main>
        {!selectedSkill ? (
          <SkillCategorySelector 
            onSelectCategory={handleSelectCategory}
            isLoggedIn={isLoggedIn}
            communityVideos={communityVideos}
            onLikeVideo={handleLikeCommunityVideo}
          />
        ) : (
          <SkillDetailView 
            skill={selectedSkill} 
            isLoggedIn={isLoggedIn} 
            onBack={handleBack}
            communityVideos={communityVideos.filter(v => v.skillCategoryId === selectedSkill.id)}
            onLikeVideo={handleLikeCommunityVideo}
            onAddVideo={handleAddCommunityVideo}
          />
        )}
      </main>
        <footer className="text-center py-6 bg-stone-200 text-stone-500 text-sm mt-8">
            <p>&copy; {new Date().getFullYear()} Wood Skill Academy. Happy building!</p>
        </footer>
        <YouTubeAgent />
    </div>
  );
};

export default App;
