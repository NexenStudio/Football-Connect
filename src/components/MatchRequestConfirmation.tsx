import { useState } from 'react';
import { ChevronLeft, Users, Calendar, MapPin, Clock } from 'lucide-react';

export default function MatchRequestConfirmation({ onBack }: { onBack: () => void }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedCourt, setSelectedCourt] = useState('');

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-zinc-900 px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <button onClick={onBack} className="text-[#00FF57]">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl">Match Request</h1>
      </div>

      <div className="px-6 py-6">
        {/* Matchup Card */}
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-6 mb-6 border border-[#00FF57]/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-xl flex items-center justify-center">
                <Users className="w-7 h-7 text-black" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Your Team</p>
                <h3 className="text-lg">Street Warriors</h3>
                <p className="text-sm text-[#00FF57]">Rating: 7.0</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center my-4">
            <div className="bg-zinc-800 text-zinc-400 px-6 py-2 rounded-full">VS</div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-[#007BFF] to-[#0056b3] rounded-xl flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-sm text-zinc-500">Opponent</p>
                <h3 className="text-lg">Karachi Kings</h3>
                <p className="text-sm text-[#007BFF]">Rating: 6.8</p>
              </div>
            </div>
          </div>
        </div>

        {/* Match Details Form */}
        <div className="space-y-4">
          <h2 className="text-lg mb-4">Match Details</h2>

          {/* Date Selection */}
          <div>
            <label className="text-sm text-zinc-400 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white focus:border-[#00FF57] focus:outline-none transition-colors"
            />
          </div>

          {/* Time Selection */}
          <div>
            <label className="text-sm text-zinc-400 mb-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Select Time
            </label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white focus:border-[#00FF57] focus:outline-none transition-colors"
            >
              <option value="">Choose time slot</option>
              <option>5:00 PM</option>
              <option>6:00 PM</option>
              <option>7:00 PM</option>
              <option>8:00 PM</option>
              <option>9:00 PM</option>
            </select>
          </div>

          {/* Court Location */}
          <div>
            <label className="text-sm text-zinc-400 mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Court Location
            </label>
            <select
              value={selectedCourt}
              onChange={(e) => setSelectedCourt(e.target.value)}
              className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white focus:border-[#00FF57] focus:outline-none transition-colors"
            >
              <option value="">Choose court</option>
              <option>DHA Sports Complex</option>
              <option>Clifton Futsal Arena</option>
              <option>Gulshan Turf</option>
              <option>North Nazimabad Sports Club</option>
              <option>Askari Sports Complex</option>
            </select>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="text-sm text-zinc-400 mb-2 block">
              Additional Notes (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Any special requests or notes..."
              className="w-full bg-zinc-900 border-2 border-[#00FF57]/30 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:border-[#00FF57] focus:outline-none transition-colors resize-none"
            />
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 my-6">
          <p className="text-sm text-zinc-400">
            ℹ️ The opponent will be notified of your match request and can accept or propose a different time.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onBack}
            className="w-full bg-gradient-to-r from-[#00FF57] to-[#00cc44] text-black py-4 rounded-xl shadow-[0_0_30px_rgba(0,255,87,0.3)] active:scale-95 transition-transform"
          >
            Send Match Request
          </button>
          <button
            onClick={onBack}
            className="w-full bg-zinc-900 border border-zinc-800 text-zinc-400 py-4 rounded-xl active:scale-95 transition-transform"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
