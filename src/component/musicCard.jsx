import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Heart, Search } from 'lucide-react';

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

const SearchBar = ({ onSearch, searching }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-6">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for any song..."
          className="w-full px-6 py-4 pr-14 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-full text-white placeholder-purple-200 focus:outline-none focus:border-purple-400 transition-all"
          disabled={searching}
        />
        <button
          type="submit"
          disabled={searching || !query.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:opacity-50 rounded-full transition-all"
        >
          {searching ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Search className="w-5 h-5 text-white" />
          )}
        </button>
      </form>
    </div>
  );
};

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentView, setCurrentView] = useState(0);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searching, setSearching] = useState(false);

  React.useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Generate 3 songs with title, artist, image URL (use Unsplash), and complete lyrics. 
            Return ONLY a JSON array with no preamble or markdown. Format:
            [{"title": "Song Name", "artist": "Artist Name", "image": "https://images.unsplash.com/...", "lyrics": "Full lyrics here"}]`
          }]
        })
      });

      const data = await response.json();
      const text = data.content.find(item => item.type === 'text')?.text || '';
      const cleanText = text.replace(/```json|```/g, '').trim();
      const songsData = JSON.parse(cleanText);
      
      setSongs(songsData);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching songs:', err);
      setError('Failed to load songs');
      setLoading(false);
    }
  };

  const searchSong = async (query) => {
    try {
      setSearching(true);
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Generate a song based on this search query: "${query}". 
            Create a song with title, artist, image URL (use Unsplash related to the theme), and complete lyrics that match the query theme.
            Return ONLY a JSON object with no preamble or markdown. Format:
            {"title": "Song Name", "artist": "Artist Name", "image": "https://images.unsplash.com/...", "lyrics": "Full lyrics here"}`
          }]
        })
      });

      const data = await response.json();
      const text = data.content.find(item => item.type === 'text')?.text || '';
      const cleanText = text.replace(/```json|```/g, '').trim();
      const newSong = JSON.parse(cleanText);
      
      setSongs([newSong, ...songs]);
      setCurrentSongIndex(0);
      setCurrentView(0);
      setSearching(false);
    } catch (err) {
      console.error('Error searching song:', err);
      setSearching(false);
      alert('Failed to search for song. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading your music...</p>
        </div>
      </div>
    );
  }

  if (error || songs.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">{error || 'No songs available'}</p>
          <button 
            onClick={fetchSongs}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-full transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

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
      <SearchBar onSearch={searchSong} searching={searching} />
      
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