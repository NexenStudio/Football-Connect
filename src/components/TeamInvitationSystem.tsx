import { useState } from 'react';
import { User, UserPlus, Clock, Users } from 'lucide-react';

interface TeamInvitationSystemProps {
  onBack: () => void;
  onInvitePlayer?: (playerId: string, type: 'team' | 'match') => void;
}

export default function TeamInvitationSystem({ onBack, onInvitePlayer }: TeamInvitationSystemProps) {
  const [selectedTab, setSelectedTab] = useState<'team' | 'match'>('team');

  const availablePlayers = [
    { id: '1', name: 'Ahmed Khan', position: 'Midfielder', skill: 8, matches: 34, fee: null },
    { id: '2', name: 'Ali Raza', position: 'Forward', skill: 7, matches: 28, fee: 500 },
    { id: '3', name: 'Hassan Malik', position: 'Defender', skill: 9, matches: 42, fee: null },
    { id: '4', name: 'Bilal Ahmed', position: 'Goalkeeper', skill: 6, matches: 18, fee: 300 },
    { id: '5', name: 'Imran Syed', position: 'Winger', skill: 8, matches: 36, fee: 600 },
  ];

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-b from-zinc-900 to-black px-6 pt-12 pb-6">
        <button 
          onClick={onBack}
          className="text-[#00FF57] mb-4"
        >
          ← Back
        </button>
        <h1 className="text-3xl mb-2">
          Team <span className="text-[#00FF57]">Invitations</span>
        </h1>
        <p className="text-zinc-500">Invite players to join your team</p>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Tab Selector */}
        <div className="bg-zinc-900 rounded-xl p-1.5 grid grid-cols-2 gap-1">
          <button
            onClick={() => setSelectedTab('team')}
            className={`py-3 rounded-lg transition-all ${
              selectedTab === 'team'
                ? 'bg-[#00FF57] text-black'
                : 'bg-transparent text-zinc-400'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Users className="w-4 h-4" />
              <span>Lifetime Team</span>
            </div>
          </button>
          <button
            onClick={() => setSelectedTab('match')}
            className={`py-3 rounded-lg transition-all ${
              selectedTab === 'match'
                ? 'bg-[#00FF57] text-black'
                : 'bg-transparent text-zinc-400'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Per Match</span>
            </div>
          </button>
        </div>

        {/* Info Card */}
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/30 rounded-xl p-4">
          <p className="text-sm text-blue-400">
            {selectedTab === 'team' 
              ? '💡 Invite players to permanently join your team roster. They will be part of all future matches.'
              : '💡 Hire players for a single match. Perfect for filling in missing positions or trying out new players.'
            }
          </p>
        </div>

        {/* Available Players List */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-zinc-400">
              {selectedTab === 'team' ? 'Available for Teams' : 'Available for Hire'}
            </h2>
            <span className="text-sm text-zinc-600">{availablePlayers.length} players</span>
          </div>

          <div className="space-y-4">
            {availablePlayers.map((player) => (
              <div
                key={player.id}
                className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-5 border border-zinc-800"
              >
                <div className="flex gap-4 mb-4">
                  {/* Player Photo */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-xl flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-black" />
                  </div>

                  {/* Player Info */}
                  <div className="flex-1">
                    <h3 className="text-lg mb-1">{player.name}</h3>
                    <p className="text-sm text-zinc-500 mb-2">{player.position}</p>
                    <div className="flex gap-2 flex-wrap">
                      <span className="bg-[#00FF57]/20 text-[#00FF57] px-2 py-1 rounded-md text-xs">
                        Skill: {player.skill}/10
                      </span>
                      <span className="bg-zinc-800 text-zinc-400 px-2 py-1 rounded-md text-xs">
                        {player.matches} matches
                      </span>
                    </div>
                  </div>
                </div>

                {/* Fee (for per-match) */}
                {selectedTab === 'match' && player.fee && (
                  <div className="mb-4 p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                    <p className="text-sm text-orange-400">
                      Match Fee: <span className="text-orange-300 font-medium">Rs. {player.fee}</span>
                    </p>
                  </div>
                )}

                {/* Stats Bar */}
                <div className="flex gap-4 mb-4 p-3 bg-black/50 rounded-lg">
                  <div className="flex-1 text-center">
                    <div className="text-xl text-white mb-1">{player.matches}</div>
                    <div className="text-xs text-zinc-500">Matches</div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="text-xl text-[#00FF57] mb-1">{player.skill}.0</div>
                    <div className="text-xs text-zinc-500">Rating</div>
                  </div>
                  <div className="flex-1 text-center">
                    <div className="text-xl text-[#00A3FF] mb-1">
                      {selectedTab === 'team' ? '✓' : player.fee ? `${player.fee}` : 'Free'}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {selectedTab === 'team' ? 'Available' : 'Fee'}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg py-2.5 text-white text-sm active:scale-95 transition-transform">
                    View Profile
                  </button>
                  <button
                    onClick={() => onInvitePlayer?.(player.id, selectedTab)}
                    className="flex-1 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-lg py-2.5 text-black text-sm font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <UserPlus className="w-4 h-4" />
                    {selectedTab === 'team' ? 'Invite to Team' : 'Hire for Match'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Info Section (only for lifetime team) */}
        {selectedTab === 'team' && (
          <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-6 border border-[#00FF57]/20">
            <h3 className="text-lg mb-4">Your Team: <span className="text-[#00FF57]">Street Warriors</span></h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-black/50 rounded-lg">
                <div className="text-2xl text-white mb-1">8/12</div>
                <div className="text-xs text-zinc-500">Players</div>
              </div>
              <div className="text-center p-3 bg-black/50 rounded-lg">
                <div className="text-2xl text-[#00FF57] mb-1">4</div>
                <div className="text-xs text-zinc-500">Slots Left</div>
              </div>
            </div>
            <p className="text-xs text-zinc-500 mt-4 text-center">
              You can invite up to 4 more players to join your team
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
