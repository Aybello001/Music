import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Heart } from 'lucide-react';

const MusicCard = ({ song, currentView, onSwipe }) => {
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      onSwipe('left');
    }
    if (touchStart - touchEnd < -75) {
      onSwipe('right');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      {/* Desktop View */}
      <div className="hidden md:flex flex-col bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-8 text-center border-b border-purple-700">
          <h2 className="text-3xl font-bold text-white mb-2">{song.title}</h2>
          <p className="text-purple-200 text-lg">{song.artist}</p>
        </div>
        
        <div className="flex flex-1">
          <div className="w-1/2 p-8 flex items-center justify-center bg-black/20">
            <img 
              src={song.image} 
              alt={song.title}
              className="w-full max-w-sm rounded-2xl shadow-2xl"
            />
          </div>
          
          <div className="w-1/2 p-8 overflow-y-auto max-h-96">
            <h3 className="text-xl font-semibold text-purple-200 mb-4">Lyrics</h3>
            <p className="text-white/90 leading-relaxed whitespace-pre-line">
              {song.lyrics}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile View */}
      <div 
        className="md:hidden bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-3xl shadow-2xl overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="p-6 text-center border-b border-purple-700">
          <h2 className="text-2xl font-bold text-white mb-1">{song.title}</h2>
          <p className="text-purple-200">{song.artist}</p>
        </div>

        <div className="relative h-[400px] overflow-hidden">
          <div 
            className="flex transition-transform duration-300 ease-out h-full"
            style={{ transform: `translateX(-${currentView * 100}%)` }}
          >
            <div className="w-full flex-shrink-0 p-6 flex items-center justify-center">
              <img 
                src={song.image} 
                alt={song.title}
                className="w-full max-w-xs rounded-2xl shadow-2xl"
              />
            </div>
            
            <div className="w-full flex-shrink-0 p-6 overflow-y-auto">
              <h3 className="text-lg font-semibold text-purple-200 mb-3">Lyrics</h3>
              <p className="text-white/90 leading-relaxed whitespace-pre-line text-sm">
                {song.lyrics}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 py-3 bg-black/20">
          <div 
            className={`w-2 h-2 rounded-full transition-all ${currentView === 0 ? 'bg-white w-6' : 'bg-white/40'}`}
          />
          <div 
            className={`w-2 h-2 rounded-full transition-all ${currentView === 1 ? 'bg-white w-6' : 'bg-white/40'}`}
          />
        </div>
      </div>
    </div>
  );
};

const Control = ({ isPlaying, onPlayPause, onNext, onPrev, isFavorite, onToggleFavorite }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 mt-6">
      <div className="bg-gradient-to-r from-purple-900/80 to-indigo-900/80 backdrop-blur-lg rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-center gap-4 mb-4">
          <button 
            onClick={onToggleFavorite}
            className="p-3 hover:bg-white/10 rounded-full transition-all"
          >
            <Heart 
              className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </button>
          
          <button 
            onClick={onPrev}
            className="p-3 hover:bg-white/10 rounded-full transition-all"
          >
            <SkipBack className="w-6 h-6 text-white" />
          </button>
          
          <button 
            onClick={onPlayPause}
            className="p-5 bg-white hover:bg-purple-100 rounded-full transition-all shadow-lg"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-purple-900" />
            ) : (
              <Play className="w-8 h-8 text-purple-900 ml-1" />
            )}
          </button>
          
          <button 
            onClick={onNext}
            className="p-3 hover:bg-white/10 rounded-full transition-all"
          >
            <SkipForward className="w-6 h-6 text-white" />
          </button>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-purple-200">
            <span>1:24</span>
            <span>3:45</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-1.5 cursor-pointer">
            <div className="bg-white rounded-full h-1.5 w-1/3 transition-all" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentView, setCurrentView] = useState(0);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const songs = [
    {
      title: "Midnight Dreams",
      artist: "Luna Sky",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500&h=500&fit=crop",
      lyrics: `In the silence of the night
Stars are shining oh so bright
Dreams are floating in the air
Whispers everywhere

Dancing shadows on the wall
Hear the midnight call
Lost in melodies so sweet
Feel the rhythm and the beat

Close your eyes and drift away
Let the music guide your way
In this moment we are free
Just you and me`
    },
    {
      title: "Summer Breeze",
      artist: "Ocean Wave",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=500&fit=crop",
      lyrics: `Golden rays upon my face
Feel the warmth of your embrace
Ocean waves are calling me
Come and set me free

Barefoot dancing in the sand
Walking hand in hand
Summer breeze through my hair
Love is in the air

These are days we won't forget
No regrets, no regrets
Living in the moment now
Take your final bow`
    }
  ];

  const currentSong = songs[currentSongIndex];

  const handleSwipe = (direction) => {
    if (direction === 'left' && currentView < 1) {
      setCurrentView(1);
    } else if (direction === 'right' && currentView > 0) {
      setCurrentView(0);
    }
  };

  const handleNext = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    setCurrentView(0);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setCurrentView(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 flex flex-col items-center justify-center p-4">
      <MusicCard 
        song={currentSong}
        currentView={currentView}
        onSwipe={handleSwipe}
      />
      
      <Control 
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
        isFavorite={isFavorite}
        onToggleFavorite={() => setIsFavorite(!isFavorite)}
      />
    </div>
  );
}