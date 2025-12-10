import { Users, TrendingUp, Search, UserPlus } from 'lucide-react';

export default function TeamsScreen({ onViewTeam, onInvitePlayers }: { 
  onViewTeam: () => void;
  onInvitePlayers?: () => void;
}) {
  const teams = [
    { name: 'Street Warriors', rating: 7.0, wins: 12, losses: 5, isMyTeam: true },
    { name: 'Gulshan Gladiators', rating: 9.2, wins: 28, losses: 3, isMyTeam: false },
    { name: 'DHA Dominators', rating: 8.9, wins: 25, losses: 5, isMyTeam: false },
    { name: 'Clifton Champions', rating: 8.7, wins: 23, losses: 6, isMyTeam: false },
    { name: 'Karachi Kings', rating: 6.8, wins: 15, losses: 12, isMyTeam: false },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-6">
        <h1 className="text-3xl mb-2">
          <span className="text-[#00FF57]">Teams</span>
        </h1>
        <p className="text-zinc-500">Discover futsal teams in Karachi</p>
      </div>

      {/* Invite Players Button */}
      <div className="px-6 pb-4">
        <button
          onClick={onInvitePlayers}
          className="w-full bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-xl py-3 text-black font-medium flex items-center justify-center gap-2 active:scale-98 transition-transform shadow-[0_0_20px_rgba(0,255,87,0.2)]"
        >
          <UserPlus className="w-5 h-5" />
          Invite Players to Team
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-6 pb-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search teams..."
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl pl-12 pr-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Teams List */}
      <div className="px-6 pb-6">
        <div className="space-y-3">
          {teams.map((team, index) => (
            <div
              key={index}
              onClick={team.isMyTeam ? onViewTeam : undefined}
              className={`rounded-2xl p-5 border transition-all ${
                team.isMyTeam
                  ? 'bg-gradient-to-r from-[#00FF57]/20 to-transparent border-[#00FF57] cursor-pointer active:scale-98'
                  : 'bg-zinc-900 border-zinc-800'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  team.isMyTeam
                    ? 'bg-gradient-to-br from-[#00FF57] to-[#00cc44]'
                    : 'bg-gradient-to-br from-zinc-700 to-zinc-800'
                }`}>
                  <Users className={`w-7 h-7 ${team.isMyTeam ? 'text-black' : 'text-white'}`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={team.isMyTeam ? 'text-[#00FF57]' : ''}>
                      {team.name}
                    </h3>
                    {team.isMyTeam && (
                      <span className="bg-[#00FF57] text-black px-2 py-0.5 rounded-full text-xs">
                        Your Team
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {team.wins}W - {team.losses}L
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className={`text-2xl mb-1 ${team.isMyTeam ? 'text-[#00FF57]' : 'text-white'}`}>
                    {team.rating}
                  </div>
                  <div className="text-xs text-zinc-500">Rating</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}