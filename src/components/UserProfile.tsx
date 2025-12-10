import { Edit, LogOut, User, Trophy, Target, Award, UserPlus, Users, Bell } from 'lucide-react';

export default function UserProfile({ onLogout, onPlayerRegister, onPlayerMarketplace, onPlayerNotifications }: { 
  onLogout: () => void;
  onPlayerRegister?: () => void;
  onPlayerMarketplace?: () => void;
  onPlayerNotifications?: () => void;
}) {
  const recentMatches = [
    { opponent: 'Karachi Kings', result: 'Won 5-3', date: 'Dec 5, 2025', mvp: true },
    { opponent: 'Clifton Strikers', result: 'Lost 2-4', date: 'Dec 1, 2025', mvp: false },
    { opponent: 'Gulshan Giants', result: 'Won 3-2', date: 'Nov 28, 2025', mvp: false },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Header with Cover */}
      <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-black h-32 relative">
        <div className="absolute -bottom-16 left-6 flex items-end gap-4">
          <div className="w-32 h-32 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-2xl flex items-center justify-center border-4 border-black shadow-[0_0_40px_rgba(0,255,87,0.3)]">
            <User className="w-16 h-16 text-black" />
          </div>
        </div>
      </div>

      <div className="px-6 pt-20 pb-6">
        {/* User Info */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl mb-1">Ahmed Khan</h1>
            <p className="text-zinc-500">Team Captain</p>
            <p className="text-sm text-zinc-600 mt-1">Street Warriors</p>
          </div>
          <button className="bg-zinc-900 border-2 border-[#00FF57] text-[#00FF57] p-3 rounded-xl active:scale-95 transition-transform">
            <Edit className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-zinc-900 rounded-xl p-4 text-center border border-zinc-800">
            <Trophy className="w-6 h-6 mx-auto mb-2 text-[#00FF57]" />
            <div className="text-2xl text-white mb-1">12</div>
            <div className="text-xs text-zinc-500">Matches Won</div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-4 text-center border border-zinc-800">
            <Target className="w-6 h-6 mx-auto mb-2 text-[#FF6600]" />
            <div className="text-2xl text-white mb-1">15</div>
            <div className="text-xs text-zinc-500">Goals Scored</div>
          </div>

          <div className="bg-zinc-900 rounded-xl p-4 text-center border border-zinc-800">
            <Award className="w-6 h-6 mx-auto mb-2 text-[#007BFF]" />
            <div className="text-2xl text-white mb-1">2</div>
            <div className="text-xs text-zinc-500">MVP Awards</div>
          </div>
        </div>

        {/* Personal Info Section */}
        <div className="bg-zinc-900 rounded-xl p-5 mb-6 border border-zinc-800">
          <h3 className="text-lg mb-4">Personal Information</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-zinc-800">
              <span className="text-zinc-400 text-sm">Email</span>
              <span className="text-white text-sm">ahmed.khan@email.com</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-zinc-800">
              <span className="text-zinc-400 text-sm">Phone</span>
              <span className="text-white text-sm">+92 300 1234567</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-zinc-800">
              <span className="text-zinc-400 text-sm">Position</span>
              <span className="text-white text-sm">Forward</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-zinc-400 text-sm">Age Group</span>
              <span className="text-white text-sm">Open</span>
            </div>
          </div>
        </div>

        {/* Recent Matches */}
        <div className="mb-6">
          <h3 className="text-lg mb-4">Recent Matches</h3>
          <div className="space-y-3">
            {recentMatches.map((match, index) => (
              <div key={index} className="bg-zinc-900 rounded-xl p-4 border border-zinc-800">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm mb-1">vs {match.opponent}</p>
                    <p className="text-xs text-zinc-500">{match.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {match.mvp && (
                      <div className="bg-[#FF6600]/20 text-[#FF6600] px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        MVP
                      </div>
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      match.result.startsWith('Won')
                        ? 'bg-[#00FF57]/20 text-[#00FF57]'
                        : 'bg-red-500/20 text-red-500'
                    }`}>
                      {match.result}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings & Actions */}
        <div className="space-y-3">
          {/* Player Features Section */}
          <div className="bg-gradient-to-br from-[#00FF57]/10 to-[#00cc44]/10 border border-[#00FF57]/30 rounded-xl p-4 mb-3">
            <h3 className="text-sm text-[#00FF57] mb-3">Player Features</h3>
            <div className="space-y-2">
              <button 
                onClick={onPlayerRegister}
                className="w-full bg-zinc-900 border border-zinc-800 text-white py-3 rounded-lg flex items-center justify-between px-4 active:scale-95 transition-transform"
              >
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#00FF57]" />
                  <span>Register as Player</span>
                </div>
                <span className="text-zinc-500">→</span>
              </button>
              <button 
                onClick={onPlayerMarketplace}
                className="w-full bg-zinc-900 border border-zinc-800 text-white py-3 rounded-lg flex items-center justify-between px-4 active:scale-95 transition-transform"
              >
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#00A3FF]" />
                  <span>Player Marketplace</span>
                </div>
                <span className="text-zinc-500">→</span>
              </button>
              <button 
                onClick={onPlayerNotifications}
                className="w-full bg-zinc-900 border border-zinc-800 text-white py-3 rounded-lg flex items-center justify-between px-4 active:scale-95 transition-transform"
              >
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#FF6600]" />
                  <span>Player Notifications</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">3</span>
                  <span className="text-zinc-500">→</span>
                </div>
              </button>
            </div>
          </div>

          <button className="w-full bg-zinc-900 border border-zinc-800 text-white py-4 rounded-xl flex items-center justify-between px-5 active:scale-95 transition-transform">
            <span>Edit Profile</span>
            <Edit className="w-5 h-5 text-zinc-500" />
          </button>

          <button className="w-full bg-zinc-900 border border-zinc-800 text-white py-4 rounded-xl flex items-center justify-between px-5 active:scale-95 transition-transform">
            <span>Settings</span>
            <span className="text-zinc-500">→</span>
          </button>

          <button className="w-full bg-zinc-900 border border-zinc-800 text-white py-4 rounded-xl flex items-center justify-between px-5 active:scale-95 transition-transform">
            <span>Help & Support</span>
            <span className="text-zinc-500">→</span>
          </button>

          <button
            onClick={onLogout}
            className="w-full bg-red-900/20 border-2 border-red-500 text-red-500 py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}