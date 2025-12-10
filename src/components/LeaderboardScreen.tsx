import { ChevronLeft, Trophy, TrendingUp, Award } from 'lucide-react';

export default function LeaderboardScreen({ onBack }: { onBack: () => void }) {
  const teams = [
    { rank: 1, name: 'Gulshan Gladiators', rating: 9.2, wins: 28, losses: 3, mvps: 12, isCurrentUser: false },
    { rank: 2, name: 'DHA Dominators', rating: 8.9, wins: 25, losses: 5, mvps: 10, isCurrentUser: false },
    { rank: 3, name: 'Clifton Champions', rating: 8.7, wins: 23, losses: 6, mvps: 9, isCurrentUser: false },
    { rank: 4, name: 'Askari Assassins', rating: 8.4, wins: 22, losses: 7, mvps: 8, isCurrentUser: false },
    { rank: 5, name: 'North Ninjas', rating: 8.1, wins: 20, losses: 8, mvps: 7, isCurrentUser: false },
    { rank: 6, name: 'Malir Masters', rating: 7.8, wins: 19, losses: 9, mvps: 6, isCurrentUser: false },
    { rank: 7, name: 'Saddar Strikers', rating: 7.5, wins: 18, losses: 10, mvps: 5, isCurrentUser: false },
    { rank: 8, name: 'Street Warriors', rating: 7.0, wins: 12, losses: 5, mvps: 3, isCurrentUser: true },
    { rank: 9, name: 'Karachi Kings', rating: 6.8, wins: 15, losses: 12, mvps: 4, isCurrentUser: false },
    { rank: 10, name: 'Baldia Blazers', rating: 6.5, wins: 14, losses: 13, mvps: 3, isCurrentUser: false },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-6 sticky top-0 z-10">
        <button onClick={onBack} className="text-[#00FF57] mb-4">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-3xl mb-2">
          <span className="text-[#00FF57]">Leaderboard</span>
        </h1>
        <p className="text-zinc-500">Top teams in Karachi</p>
      </div>

      {/* Top 3 Podium */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-3 gap-3 mb-8">
          {/* 2nd Place */}
          <div className="pt-8">
            <div className="bg-gradient-to-br from-zinc-700 to-zinc-800 rounded-2xl p-4 text-center border-2 border-zinc-600">
              <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-zinc-400 to-zinc-500 rounded-full flex items-center justify-center">
                <span className="text-xl">2</span>
              </div>
              <p className="text-xs mb-1 truncate">{teams[1].name}</p>
              <p className="text-[#00FF57]">{teams[1].rating}</p>
            </div>
          </div>

          {/* 1st Place */}
          <div>
            <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-2xl p-4 text-center border-2 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
              <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-200" />
              <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-xl text-black">1</span>
              </div>
              <p className="text-xs mb-1 truncate text-yellow-100">{teams[0].name}</p>
              <p className="text-yellow-50">{teams[0].rating}</p>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="pt-12">
            <div className="bg-gradient-to-br from-orange-700 to-orange-800 rounded-2xl p-4 text-center border-2 border-orange-600">
              <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <span className="text-xl">3</span>
              </div>
              <p className="text-xs mb-1 truncate">{teams[2].name}</p>
              <p className="text-[#00FF57]">{teams[2].rating}</p>
            </div>
          </div>
        </div>

        {/* Full Rankings List */}
        <div className="space-y-2">
          {teams.map((team) => (
            <div
              key={team.rank}
              className={`rounded-xl p-4 border transition-all ${
                team.isCurrentUser
                  ? 'bg-gradient-to-r from-[#00FF57]/20 to-transparent border-[#00FF57] shadow-[0_0_20px_rgba(0,255,87,0.2)]'
                  : 'bg-zinc-900 border-zinc-800'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Rank Badge */}
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    team.rank === 1
                      ? 'bg-gradient-to-br from-yellow-500 to-yellow-600'
                      : team.rank === 2
                      ? 'bg-gradient-to-br from-zinc-400 to-zinc-500'
                      : team.rank === 3
                      ? 'bg-gradient-to-br from-orange-600 to-orange-700'
                      : team.isCurrentUser
                      ? 'bg-gradient-to-br from-[#00FF57] to-[#00cc44]'
                      : 'bg-zinc-800'
                  }`}
                >
                  <span className={team.rank <= 3 || team.isCurrentUser ? 'text-black' : 'text-white'}>
                    {team.rank}
                  </span>
                </div>

                {/* Team Info */}
                <div className="flex-1 min-w-0">
                  <h3 className={`mb-1 truncate ${team.isCurrentUser ? 'text-[#00FF57]' : ''}`}>
                    {team.name}
                    {team.isCurrentUser && <span className="ml-2 text-xs text-[#00FF57]">(You)</span>}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {team.wins}W - {team.losses}L
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      {team.mvps} MVPs
                    </span>
                  </div>
                </div>

                {/* Rating */}
                <div className="text-right">
                  <div className={`text-2xl mb-1 ${team.isCurrentUser ? 'text-[#00FF57]' : 'text-white'}`}>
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
