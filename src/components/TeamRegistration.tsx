import { useState } from 'react';
import { ChevronLeft, Plus, X } from 'lucide-react';

interface Player {
  id: number;
  name: string;
  age: string;
  position: string;
}

export default function TeamRegistration({ onBack }: { onBack: () => void }) {
  const [teamLevel, setTeamLevel] = useState(5);
  const [players, setPlayers] = useState<Player[]>([]);
  const [showAddPlayer, setShowAddPlayer] = useState(false);

  const addPlayer = () => {
    setPlayers([...players, { id: Date.now(), name: '', age: '', position: 'Forward' }]);
    setShowAddPlayer(false);
  };

  const removePlayer = (id: number) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-zinc-900 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="text-[#00FF57]">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Register Team</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Team Name */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Team Name</label>
          <input
            type="text"
            placeholder="Enter team name"
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
          />
        </div>

        {/* Age Group */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Age Group</label>
          <select className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white focus:border-[#00FF57] focus:outline-none transition-colors">
            <option>U16</option>
            <option>U18</option>
            <option>U21</option>
            <option>Open</option>
          </select>
        </div>

        {/* Team Level Slider */}
        <div>
          <label className="text-sm text-zinc-400 mb-3 block">
            Team Level: <span className="text-[#00FF57]">{teamLevel}/10</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={teamLevel}
            onChange={(e) => setTeamLevel(Number(e.target.value))}
            className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{
              background: `linear-gradient(to right, #00FF57 0%, #00FF57 ${teamLevel * 10}%, #27272a ${teamLevel * 10}%, #27272a 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-zinc-600 mt-2">
            <span>Beginner</span>
            <span>Intermediate</span>
            <span>Pro</span>
          </div>
        </div>

        {/* Captain Info */}
        <div className="space-y-4">
          <h3 className="text-zinc-300">Captain Information</h3>
          <input
            type="text"
            placeholder="Captain name"
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
          />
          <input
            type="tel"
            placeholder="Phone number"
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors"
          />
        </div>

        {/* Players Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-zinc-300">Team Players</h3>
            <button
              onClick={addPlayer}
              className="flex items-center gap-2 bg-[#00FF57] text-black px-4 py-2 rounded-lg text-sm active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" />
              Add Player
            </button>
          </div>

          <div className="space-y-3">
            {players.map((player, index) => (
              <div key={player.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-zinc-500">Player {index + 1}</span>
                  <button
                    onClick={() => removePlayer(player.id)}
                    className="text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Player name"
                    className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-white placeholder-zinc-600 text-sm focus:border-[#00FF57] focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="Age"
                      className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-white placeholder-zinc-600 text-sm focus:border-[#00FF57] focus:outline-none"
                    />
                    <select className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm focus:border-[#00FF57] focus:outline-none">
                      <option>Forward</option>
                      <option>Midfielder</option>
                      <option>Defender</option>
                      <option>Goalkeeper</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}

            {players.length === 0 && (
              <div className="text-center py-8 text-zinc-500">
                No players added yet. Click "Add Player" to get started.
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={onBack}
          className="w-full bg-gradient-to-r from-[#00FF57] to-[#00cc44] text-black py-4 rounded-xl shadow-[0_0_30px_rgba(0,255,87,0.3)] active:scale-95 transition-transform mb-8"
        >
          Save Team
        </button>
      </div>
    </div>
  );
}
