import { useState } from 'react';
import { Users, Target, TrendingUp, MapPin } from 'lucide-react';

export default function MatchmakingScreen({ onRequestMatch }: { onRequestMatch: () => void }) {
  const [selectedArea, setSelectedArea] = useState('All Areas');
  const [ratingRange, setRatingRange] = useState([5, 8]);

  const teams = [
    { name: 'Karachi Kings', rating: 6.8, winRate: 68, topScorer: 'Ahmed', ageGroup: 'Open', area: 'DHA' },
    { name: 'Clifton Strikers', rating: 7.2, winRate: 72, topScorer: 'Hassan', ageGroup: 'Open', area: 'Clifton' },
    { name: 'Gulshan Giants', rating: 7.5, winRate: 75, topScorer: 'Ali', ageGroup: 'U21', area: 'Gulshan' },
    { name: 'Malir Mavericks', rating: 6.5, winRate: 65, topScorer: 'Bilal', ageGroup: 'U18', area: 'Malir' },
    { name: 'North Warriors', rating: 7.8, winRate: 78, topScorer: 'Hamza', ageGroup: 'Open', area: 'North Nazimabad' },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-6">
        <h1 className="text-3xl mb-2">Find <span className="text-[#00FF57]">Opponents</span></h1>
        <p className="text-zinc-500">Discover teams that match your level</p>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 space-y-4">
        {/* Area Selector */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Location</label>
          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white focus:border-[#00FF57] focus:outline-none"
          >
            <option>All Areas</option>
            <option>DHA</option>
            <option>Clifton</option>
            <option>Gulshan</option>
            <option>North Nazimabad</option>
            <option>Malir</option>
            <option>Saddar</option>
          </select>
        </div>

        {/* Age Group */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Age Group</label>
          <div className="flex gap-2">
            {['All', 'U16', 'U18', 'U21', 'Open'].map((age) => (
              <button
                key={age}
                className={`px-4 py-2 rounded-lg text-sm transition-all ${
                  age === 'All'
                    ? 'bg-[#00FF57] text-black'
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                }`}
              >
                {age}
              </button>
            ))}
          </div>
        </div>

        {/* Rating Range */}
        <div>
          <label className="text-sm text-zinc-400 mb-3 block">
            Team Rating: <span className="text-[#00FF57]">{ratingRange[0]} - {ratingRange[1]}</span>
          </label>
          <div className="flex gap-4">
            <input
              type="range"
              min="1"
              max="10"
              value={ratingRange[0]}
              onChange={(e) => setRatingRange([Number(e.target.value), ratingRange[1]])}
              className="flex-1 h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            />
            <input
              type="range"
              min="1"
              max="10"
              value={ratingRange[1]}
              onChange={(e) => setRatingRange([ratingRange[0], Number(e.target.value)])}
              className="flex-1 h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Teams List */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg text-zinc-400">{teams.length} Teams Available</h2>
        </div>

        <div className="space-y-3">
          {teams.map((team, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-5 border border-zinc-800"
            >
              {/* Team Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#007BFF] to-[#0056b3] rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1">{team.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <MapPin className="w-3 h-3" />
                      {team.area}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl text-[#00FF57] mb-1">{team.rating}</div>
                  <div className="text-xs text-zinc-500">Rating</div>
                </div>
              </div>

              {/* Team Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-zinc-800">
                <div>
                  <div className="flex items-center gap-1 text-zinc-400 text-xs mb-1">
                    <TrendingUp className="w-3 h-3" />
                    Win Rate
                  </div>
                  <div className="text-white">{team.winRate}%</div>
                </div>
                <div>
                  <div className="flex items-center gap-1 text-zinc-400 text-xs mb-1">
                    <Target className="w-3 h-3" />
                    Top Scorer
                  </div>
                  <div className="text-white">{team.topScorer}</div>
                </div>
                <div>
                  <div className="text-zinc-400 text-xs mb-1">Age Group</div>
                  <div className="text-white">{team.ageGroup}</div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onRequestMatch}
                className="w-full bg-gradient-to-r from-[#00FF57] to-[#00cc44] text-black py-3 rounded-xl active:scale-95 transition-transform shadow-[0_0_20px_rgba(0,255,87,0.2)]"
              >
                Request Match
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
