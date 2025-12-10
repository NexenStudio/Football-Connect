import { useState } from 'react';
import { ChevronLeft, Plus, X, Award } from 'lucide-react';

interface GoalScorer {
  id: number;
  player: string;
  goals: number;
}

export default function MatchResultSubmission({ onBack }: { onBack: () => void }) {
  const [teamAScore, setTeamAScore] = useState('');
  const [teamBScore, setTeamBScore] = useState('');
  const [goalScorers, setGoalScorers] = useState<GoalScorer[]>([]);
  const [mvp, setMvp] = useState('');

  const addGoalScorer = () => {
    setGoalScorers([...goalScorers, { id: Date.now(), player: '', goals: 1 }]);
  };

  const removeGoalScorer = (id: number) => {
    setGoalScorers(goalScorers.filter(g => g.id !== id));
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-zinc-900 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="text-[#00FF57]">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Submit Result</h1>
      </div>

      <div className="px-6 py-6">
        {/* Match Title */}
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-6 mb-6 border border-zinc-800">
          <p className="text-sm text-zinc-500 mb-2">Match Details</p>
          <h2 className="text-xl mb-1">Street Warriors vs Karachi Kings</h2>
          <p className="text-sm text-zinc-500">Dec 8, 2025 • 7:00 PM • DHA Sports Complex</p>
        </div>

        {/* Final Score */}
        <div className="mb-6">
          <h3 className="text-lg mb-4">Final Score</h3>
          <div className="grid grid-cols-3 gap-4 items-center">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Street Warriors</label>
              <input
                type="number"
                value={teamAScore}
                onChange={(e) => setTeamAScore(e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-4 text-white text-center text-2xl focus:border-[#00FF57] focus:outline-none transition-colors"
              />
            </div>

            <div className="text-center text-zinc-500 text-xl">-</div>

            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Karachi Kings</label>
              <input
                type="number"
                value={teamBScore}
                onChange={(e) => setTeamBScore(e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-900 border-2 border-[#007BFF]/30 rounded-xl px-4 py-4 text-white text-center text-2xl focus:border-[#007BFF] focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Goal Scorers */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg">Goal Scorers</h3>
            <button
              onClick={addGoalScorer}
              className="flex items-center gap-2 bg-[#00FF57] text-black px-3 py-2 rounded-lg text-sm active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>

          <div className="space-y-3">
            {goalScorers.map((scorer) => (
              <div key={scorer.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Player name"
                    className="flex-1 bg-black border border-zinc-800 rounded-lg px-3 py-2 text-white placeholder-zinc-600 text-sm focus:border-[#00FF57] focus:outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Goals"
                    min="1"
                    defaultValue="1"
                    className="w-20 bg-black border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm text-center focus:border-[#00FF57] focus:outline-none"
                  />
                  <button
                    onClick={() => removeGoalScorer(scorer.id)}
                    className="text-red-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            {goalScorers.length === 0 && (
              <div className="text-center py-6 text-zinc-500 bg-zinc-900/50 rounded-xl border border-zinc-800">
                No goal scorers added yet
              </div>
            )}
          </div>
        </div>

        {/* MVP Selection */}
        <div className="mb-6">
          <h3 className="text-lg mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#FF6600]" />
            Man of the Match (MVP)
          </h3>
          <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-4 border border-[#FF6600]/30">
            <select
              value={mvp}
              onChange={(e) => setMvp(e.target.value)}
              className="w-full bg-black border-2 border-[#FF6600]/30 rounded-lg px-4 py-3 text-white focus:border-[#FF6600] focus:outline-none transition-colors"
            >
              <option value="">Select MVP</option>
              <option>Ahmed (Street Warriors)</option>
              <option>Hassan (Street Warriors)</option>
              <option>Ali (Karachi Kings)</option>
              <option>Bilal (Karachi Kings)</option>
            </select>
            <p className="text-xs text-zinc-500 mt-2">
              💡 Best overall performer regardless of team
            </p>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="mb-6">
          <label className="text-sm text-zinc-400 mb-2 block">
            Match Notes (Optional)
          </label>
          <textarea
            rows={3}
            placeholder="Any highlights, incidents, or notes from the match..."
            className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          onClick={onBack}
          className="w-full bg-gradient-to-r from-[#00FF57] to-[#00cc44] text-black py-4 rounded-xl shadow-[0_0_30px_rgba(0,255,87,0.3)] active:scale-95 transition-transform mb-3"
        >
          Submit Result
        </button>

        <p className="text-xs text-center text-zinc-500">
          Both teams will be notified once the result is submitted
        </p>
      </div>
    </div>
  );
}
