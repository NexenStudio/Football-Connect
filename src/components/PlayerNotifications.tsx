import { useState } from 'react';
import { Bell, Users, Clock, Check, X, Trophy } from 'lucide-react';

interface PlayerNotificationsProps {
  onBack: () => void;
  onAccept?: (requestId: string) => void;
  onReject?: (requestId: string) => void;
}

export default function PlayerNotifications({ onBack, onAccept, onReject }: PlayerNotificationsProps) {
  const [selectedTab, setSelectedTab] = useState<'team' | 'match'>('team');

  const teamRequests = [
    {
      id: '1',
      teamName: 'Street Warriors',
      captain: 'Ali Hassan',
      teamRating: 7.0,
      wins: 12,
      message: 'We are looking for a skilled midfielder to join our team permanently. We play mostly on weekends.',
      time: '2 hours ago',
      type: 'team' as const
    },
    {
      id: '2',
      teamName: 'Karachi Kings',
      captain: 'Ahmed Khan',
      teamRating: 6.8,
      wins: 8,
      message: 'Join us for competitive futsal! We need a strong midfielder for our upcoming tournament.',
      time: '5 hours ago',
      type: 'team' as const
    },
    {
      id: '3',
      teamName: 'DHA Dominators',
      captain: 'Bilal Syed',
      teamRating: 8.5,
      wins: 20,
      message: 'Looking for dedicated players. Evening matches, great team spirit!',
      time: '1 day ago',
      type: 'team' as const
    }
  ];

  const matchRequests = [
    {
      id: '4',
      teamName: 'Clifton Strikers',
      captain: 'Usman Ali',
      matchDate: 'Tomorrow, 7:00 PM',
      location: 'DHA Sports Complex',
      fee: 500,
      message: 'We need a midfielder for tomorrow\'s match. Rs. 500 match fee.',
      time: '1 hour ago',
      type: 'match' as const
    },
    {
      id: '5',
      teamName: 'Gulshan Gladiators',
      captain: 'Hassan Malik',
      matchDate: 'Sun, Dec 15, 6:00 PM',
      location: 'Gulshan Arena',
      fee: 700,
      message: 'Tournament match! Looking for experienced midfielder. Good compensation.',
      time: '3 hours ago',
      type: 'match' as const
    }
  ];

  const currentRequests = selectedTab === 'team' ? teamRequests : matchRequests;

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl mb-2">
              <span className="text-[#00FF57]">Notifications</span>
            </h1>
            <p className="text-zinc-500">Team requests & invitations</p>
          </div>
          <div className="relative">
            <Bell className="w-8 h-8 text-[#00FF57]" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs">
              {currentRequests.length}
            </span>
          </div>
        </div>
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
              <span>Team Invites</span>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                selectedTab === 'team' ? 'bg-black text-[#00FF57]' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {teamRequests.length}
              </span>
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
              <span>Match Offers</span>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                selectedTab === 'match' ? 'bg-black text-[#00FF57]' : 'bg-zinc-800 text-zinc-400'
              }`}>
                {matchRequests.length}
              </span>
            </div>
          </button>
        </div>

        {/* Notification Cards */}
        <div className="space-y-4">
          {currentRequests.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
              <p className="text-zinc-500">No notifications yet</p>
            </div>
          ) : (
            currentRequests.map((request) => (
              <div
                key={request.id}
                className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-5 border border-zinc-800"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg">{request.teamName}</h3>
                      {request.type === 'team' && (
                        <span className="bg-[#00FF57]/20 text-[#00FF57] px-2 py-0.5 rounded-md text-xs">
                          Team
                        </span>
                      )}
                      {request.type === 'match' && (
                        <span className="bg-orange-500/20 text-orange-500 px-2 py-0.5 rounded-md text-xs">
                          Match
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-500">Captain: {request.captain}</p>
                  </div>
                  <span className="text-xs text-zinc-600">{request.time}</span>
                </div>

                {/* Team Info (for team requests) */}
                {request.type === 'team' && (
                  <div className="flex gap-3 mb-4 p-3 bg-black/50 rounded-lg">
                    <div className="flex-1 text-center">
                      <div className="text-lg text-[#00FF57] mb-1">{request.teamRating}</div>
                      <div className="text-xs text-zinc-500">Rating</div>
                    </div>
                    <div className="flex-1 text-center">
                      <div className="text-lg text-white mb-1">{request.wins}</div>
                      <div className="text-xs text-zinc-500">Wins</div>
                    </div>
                    <div className="flex-1 text-center">
                      <Trophy className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
                      <div className="text-xs text-zinc-500">Active</div>
                    </div>
                  </div>
                )}

                {/* Match Info (for match requests) */}
                {request.type === 'match' && 'matchDate' in request && (
                  <div className="mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-[#00FF57]" />
                      <span className="text-zinc-400">{request.matchDate}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-lg">📍</span>
                      <span className="text-zinc-400">{request.location}</span>
                    </div>
                    {request.fee && (
                      <div className="p-2 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                        <p className="text-sm text-orange-400">
                          Match Fee: <span className="text-orange-300 font-medium">Rs. {request.fee}</span>
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Message */}
                <div className="mb-4 p-3 bg-zinc-800/50 rounded-lg">
                  <p className="text-sm text-zinc-300 leading-relaxed">{request.message}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => onReject?.(request.id)}
                    className="flex-1 bg-zinc-800 border border-red-500/30 rounded-lg py-3 text-red-500 font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <X className="w-5 h-5" />
                    Reject
                  </button>
                  <button
                    onClick={() => onAccept?.(request.id)}
                    className="flex-1 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-lg py-3 text-black font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Check className="w-5 h-5" />
                    Accept
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/30 rounded-xl p-4">
          <p className="text-sm text-blue-400 leading-relaxed">
            💡 {selectedTab === 'team' 
              ? 'Team invitations are for permanent team membership. You\'ll be part of the team roster.'
              : 'Match offers are for single game participation. Perfect for trying out different teams.'
            }
          </p>
        </div>
      </div>
    </div>
  );
}
