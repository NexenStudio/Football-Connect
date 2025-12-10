import { Plus, TrendingUp, Trophy, Users, Target, Award } from 'lucide-react';
import logo from 'figma:asset/a9109d0003972ab9d286aab63c38b1a2b2dbb9dc.png';

interface HomeScreenProps {
  onCreateTeam?: () => void;
  onCreateMatch?: () => void;
  onUpdateResult?: () => void;
  onViewLeaderboard?: () => void;
  onViewTeamProfile?: () => void;
}

export default function HomeScreen({ 
  onCreateTeam, 
  onCreateMatch, 
  onUpdateResult,
  onViewLeaderboard,
  onViewTeamProfile
}: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-8 relative">
        <h1 className="text-3xl mb-2">
          Welcome, <span className="text-[#00FF57]">Captain!</span>
        </h1>
        <p className="text-zinc-500">Ready to dominate the court?</p>
        
        {/* Logo in top-right corner */}
        <div className="absolute top-12 right-6">
          <img 
            src={logo} 
            alt="Futsal Hub Karachi" 
            className="w-12 h-12 object-contain"
          />
        </div>
      </div>

      <div className="px-6 pb-6">
        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg mb-4 text-zinc-400">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={onCreateMatch}
              className="bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-2xl p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform shadow-[0_0_20px_rgba(0,255,87,0.2)]"
            >
              <Plus className="w-6 h-6 text-black" />
              <span className="text-xs text-black">Create Match</span>
            </button>

            <button
              onClick={onUpdateResult}
              className="bg-zinc-900 border-2 border-[#00FF57]/30 rounded-2xl p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform"
            >
              <Target className="w-6 h-6 text-[#00FF57]" />
              <span className="text-xs text-zinc-300">Update Result</span>
            </button>

            <button
              className="bg-zinc-900 border-2 border-[#FF6600]/30 rounded-2xl p-4 flex flex-col items-center gap-2 active:scale-95 transition-transform"
            >
              <Trophy className="w-6 h-6 text-[#FF6600]" />
              <span className="text-xs text-zinc-300">Join Cup</span>
            </button>
          </div>
        </div>

        {/* Team Stats Preview */}
        <div 
          onClick={onViewTeamProfile}
          className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-6 mb-8 border border-zinc-800 cursor-pointer active:scale-98 transition-transform"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl mb-1">Street Warriors</h3>
              <p className="text-zinc-500 text-sm">Your Team</p>
            </div>
            <div className="text-right">
              <div className="text-3xl text-[#00FF57] mb-1">7.0</div>
              <p className="text-zinc-500 text-xs">Rating</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl text-white mb-1">12</div>
              <p className="text-zinc-500 text-xs">Wins</p>
            </div>
            <div className="text-center">
              <div className="text-2xl text-zinc-400 mb-1">5</div>
              <p className="text-zinc-500 text-xs">Losses</p>
            </div>
            <div className="text-center">
              <div className="text-2xl text-[#FF6600] mb-1">#8</div>
              <p className="text-zinc-500 text-xs">Rank</p>
            </div>
            <div className="text-center">
              <div className="text-2xl text-[#00FF57] mb-1">3</div>
              <p className="text-zinc-500 text-xs">MVPs</p>
            </div>
          </div>
        </div>

        {/* Upcoming Matches */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-zinc-400">Upcoming Matches</h2>
            <button className="text-[#00FF57] text-sm">View All</button>
          </div>

          <div className="space-y-3">
            <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-zinc-500">Tomorrow, 7:00 PM</span>
                <span className="text-xs bg-[#FF6600]/20 text-[#FF6600] px-2 py-1 rounded-full">Confirmed</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <p className="text-sm">Street Warriors</p>
                    <p className="text-xs text-zinc-500">Rating: 7.0</p>
                  </div>
                </div>
                <div className="text-zinc-500">VS</div>
                <div className="flex items-center gap-2">
                  <div>
                    <p className="text-sm text-right">Karachi Kings</p>
                    <p className="text-xs text-zinc-500 text-right">Rating: 6.8</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-[#007BFF] to-[#0056b3] rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-zinc-800">
                <p className="text-xs text-zinc-500">📍 DHA Sports Complex</p>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-zinc-500">Sun, Dec 15, 5:00 PM</span>
                <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded-full">Pending</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <p className="text-sm">Street Warriors</p>
                    <p className="text-xs text-zinc-500">Rating: 7.0</p>
                  </div>
                </div>
                <div className="text-zinc-500">VS</div>
                <div className="flex items-center gap-2">
                  <div>
                    <p className="text-sm text-right">Clifton Strikers</p>
                    <p className="text-xs text-zinc-500 text-right">Rating: 7.2</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-zinc-800">
                <p className="text-xs text-zinc-500">📍 Gulshan Arena</p>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard Teaser */}
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-6 border border-[#00FF57]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#00FF57]" />
              <h2 className="text-lg">Top Teams</h2>
            </div>
            <button 
              onClick={onViewLeaderboard}
              className="text-[#00FF57] text-sm"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {[
              { rank: 1, name: 'Gulshan Gladiators', rating: 9.2, wins: 28 },
              { rank: 2, name: 'DHA Dominators', rating: 8.9, wins: 25 },
              { rank: 3, name: 'Clifton Champions', rating: 8.7, wins: 23 },
            ].map((team) => (
              <div key={team.rank} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  team.rank === 1 ? 'bg-gradient-to-br from-yellow-500 to-yellow-600' :
                  team.rank === 2 ? 'bg-gradient-to-br from-zinc-400 to-zinc-500' :
                  'bg-gradient-to-br from-orange-600 to-orange-700'
                }`}>
                  <span className="text-sm text-black">{team.rank}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm">{team.name}</p>
                  <p className="text-xs text-zinc-500">{team.wins} wins</p>
                </div>
                <div className="text-[#00FF57]">{team.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}