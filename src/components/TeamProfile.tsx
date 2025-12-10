import { ChevronLeft, Edit, Users, Trophy, Target, Award, TrendingUp } from 'lucide-react';

export default function TeamProfile({ onBack }: { onBack: () => void }) {
  const players = [
    { name: 'Ahmed Khan', position: 'Forward', goals: 15, mvps: 2 },
    { name: 'Hassan Ali', position: 'Midfielder', goals: 8, mvps: 1 },
    { name: 'Bilal Shah', position: 'Defender', goals: 2, mvps: 0 },
    { name: 'Hamza Raza', position: 'Goalkeeper', goals: 0, mvps: 0 },
    { name: 'Ali Akbar', position: 'Forward', goals: 12, mvps: 0 },
  ];

  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-6">
        <button onClick={onBack} className="text-[#00FF57] mb-4">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2 text-white">Street Warriors</h1>
            <p className="text-zinc-500">Your Team Profile</p>
          </div>
          <button className="bg-zinc-900 border-2 border-[#00FF57] text-[#00FF57] p-3 rounded-xl active:scale-95 transition-transform">
            <Edit className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="px-6">
        {/* Team Logo & Rating */}
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-6 mb-6 border border-[#00FF57]/20 text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(0,255,87,0.3)]">
            <Users className="w-12 h-12 text-black" />
          </div>
          <div className="text-5xl text-[#00FF57] mb-2">7.0</div>
          <p className="text-zinc-500">Team Rating</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
            <div className="flex items-center gap-2 text-[#00FF57] mb-2">
              <Trophy className="w-5 h-5" />
              <span className="text-xs text-zinc-400">Wins</span>
            </div>
            <div className="text-3xl text-white">12</div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
            <div className="flex items-center gap-2 text-zinc-500 mb-2">
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs text-zinc-400">Losses</span>
            </div>
            <div className="text-3xl text-zinc-400">5</div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
            <div className="flex items-center gap-2 text-[#FF6600] mb-2">
              <Target className="w-5 h-5" />
              <span className="text-xs text-zinc-400">Total Goals</span>
            </div>
            <div className="text-3xl text-white">37</div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
            <div className="flex items-center gap-2 text-[#007BFF] mb-2">
              <Award className="w-5 h-5" />
              <span className="text-xs text-zinc-400">MVPs</span>
            </div>
            <div className="text-3xl text-white">3</div>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="bg-zinc-900 rounded-xl p-5 mb-6 border border-zinc-800">
          <h3 className="text-lg mb-4">Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-zinc-400">Win Rate</span>
                <span className="text-[#00FF57]">71%</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-[#00FF57] to-[#00cc44] h-full rounded-full" style={{ width: '71%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-zinc-400">Goals Per Game</span>
                <span className="text-white">2.2</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-[#FF6600] to-[#cc5200] h-full rounded-full" style={{ width: '44%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-zinc-400">Clean Sheets</span>
                <span className="text-white">4/17</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-[#007BFF] to-[#0056b3] h-full rounded-full" style={{ width: '24%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Rank Card */}
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-5 mb-6 border border-zinc-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-400 text-sm mb-1">Current Rank</p>
              <h3 className="text-3xl text-[#FF6600]">#8</h3>
              <p className="text-zinc-500 text-sm mt-1">in Karachi</p>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-[#FF6600] to-[#cc5200] rounded-xl flex items-center justify-center">
              <Trophy className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        {/* Players List */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl">Team Players</h2>
            <button className="text-[#00FF57] text-sm">+ Add Player</button>
          </div>

          <div className="space-y-2">
            {players.map((player, index) => (
              <div key={index} className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-lg flex items-center justify-center">
                      <span className="text-black">{player.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-sm mb-1">{player.name}</p>
                      <p className="text-xs text-zinc-500">{player.position}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <p className="text-sm text-white">{player.goals}</p>
                        <p className="text-xs text-zinc-500">Goals</p>
                      </div>
                      {player.mvps > 0 && (
                        <div className="text-center">
                          <div className="flex items-center gap-1">
                            <Award className="w-4 h-4 text-[#FF6600]" />
                            <span className="text-sm text-[#FF6600]">{player.mvps}</span>
                          </div>
                          <p className="text-xs text-zinc-500">MVP</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Edit Team Button */}
        <button className="w-full bg-zinc-900 border-2 border-[#00FF57] text-[#00FF57] py-4 rounded-xl active:scale-95 transition-transform mb-6">
          Edit Team Details
        </button>
      </div>
    </div>
  );
}
