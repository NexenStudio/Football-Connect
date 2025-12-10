import { Trophy, Calendar, Users, DollarSign, Clock } from 'lucide-react';

export default function TournamentsScreen() {
  const tournaments = [
    {
      id: 1,
      name: 'Karachi Winter Cup 2025',
      fee: 'FREE',
      startDate: 'Dec 20, 2025',
      slots: '4/16',
      status: 'open',
      prize: '50,000 PKR',
      format: '5v5',
    },
    {
      id: 2,
      name: 'DHA Champions League',
      fee: '5,000 PKR',
      startDate: 'Jan 5, 2026',
      slots: '8/12',
      status: 'open',
      prize: '100,000 PKR',
      format: '5v5',
    },
    {
      id: 3,
      name: 'Clifton Knockout Tournament',
      fee: 'FREE',
      startDate: 'Dec 28, 2025',
      slots: '12/16',
      status: 'filling',
      prize: 'Trophy',
      format: '5v5',
    },
    {
      id: 4,
      name: 'New Year Futsal Fest',
      fee: '3,000 PKR',
      startDate: 'Jan 1, 2026',
      slots: '6/8',
      status: 'open',
      prize: '75,000 PKR',
      format: '5v5',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-6">
        <h1 className="text-3xl mb-2">
          <span className="text-[#FF6600]">Tournaments</span>
        </h1>
        <p className="text-zinc-500">Join competitive cups in Karachi</p>
      </div>

      {/* Filters */}
      <div className="px-6 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'Free', 'Paid', 'Open', 'Starting Soon'].map((filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                filter === 'All'
                  ? 'bg-[#FF6600] text-black'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Tournaments List */}
      <div className="px-6 pb-6 space-y-4">
        {tournaments.map((tournament) => (
          <div
            key={tournament.id}
            className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl overflow-hidden border border-zinc-800"
          >
            {/* Tournament Header */}
            <div className="p-5 pb-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg mb-2">{tournament.name}</h3>
                  <div className="flex items-center gap-2">
                    {tournament.fee === 'FREE' ? (
                      <span className="bg-[#00FF57] text-black px-3 py-1 rounded-full text-xs">
                        FREE
                      </span>
                    ) : (
                      <span className="bg-[#FF6600] text-black px-3 py-1 rounded-full text-xs">
                        {tournament.fee}
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      tournament.status === 'open'
                        ? 'bg-green-500/20 text-green-500'
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {tournament.status === 'open' ? 'Open' : 'Filling Fast'}
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#FF6600] to-[#cc5200] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Tournament Details */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-black/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                    <Calendar className="w-3 h-3" />
                    Start Date
                  </div>
                  <div className="text-sm text-white">{tournament.startDate}</div>
                </div>

                <div className="bg-black/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                    <Users className="w-3 h-3" />
                    Teams Joined
                  </div>
                  <div className="text-sm text-white">{tournament.slots}</div>
                </div>

                <div className="bg-black/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                    <Trophy className="w-3 h-3" />
                    Prize
                  </div>
                  <div className="text-sm text-[#FF6600]">{tournament.prize}</div>
                </div>

                <div className="bg-black/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 text-zinc-400 text-xs mb-1">
                    <Users className="w-3 h-3" />
                    Format
                  </div>
                  <div className="text-sm text-white">{tournament.format}</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
                  <span>Registration Progress</span>
                  <span>{tournament.slots}</span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#FF6600] to-[#cc5200] h-full rounded-full transition-all"
                    style={{
                      width: `${(parseInt(tournament.slots.split('/')[0]) / parseInt(tournament.slots.split('/')[1])) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>

              {/* Action Button */}
              <button className="w-full bg-gradient-to-r from-[#FF6600] to-[#cc5200] text-white py-3 rounded-xl active:scale-95 transition-transform shadow-[0_0_20px_rgba(255,102,0,0.2)]">
                Join Tournament
              </button>
            </div>

            {/* Additional Info Footer */}
            <div className="bg-black/30 px-5 py-3 border-t border-zinc-800">
              <button className="text-sm text-[#FF6600] flex items-center gap-2">
                View Brackets & Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
