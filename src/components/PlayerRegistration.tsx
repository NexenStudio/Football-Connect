import { useState } from 'react';
import { Upload, User, MapPin, Target, Calendar, FileText } from 'lucide-react';

interface PlayerRegistrationProps {
  onBack: () => void;
  onRegister?: () => void;
}

export default function PlayerRegistration({ onBack, onRegister }: PlayerRegistrationProps) {
  const [skillLevel, setSkillLevel] = useState(5);
  const [selectedPosition, setSelectedPosition] = useState('');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const positions = [
    'Goalkeeper',
    'Defender',
    'Midfielder',
    'Forward',
    'Winger',
    'Any Position'
  ];

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(selectedDays.filter(d => d !== day));
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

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
          Register as <span className="text-[#00FF57]">Player</span>
        </h1>
        <p className="text-zinc-500">Join the futsal community</p>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Photo Upload */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Profile Photo</label>
          <div className="bg-zinc-900 border-2 border-dashed border-zinc-700 rounded-xl p-8 flex flex-col items-center gap-3 cursor-pointer hover:border-[#00FF57]/50 transition-colors">
            <Upload className="w-8 h-8 text-zinc-500" />
            <p className="text-sm text-zinc-500">Tap to upload photo</p>
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-12 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#00FF57] transition-colors"
            />
          </div>
        </div>

        {/* Age */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Age</label>
          <input
            type="number"
            placeholder="Enter your age"
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#00FF57] transition-colors"
          />
        </div>

        {/* City */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">City</label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              value="Karachi"
              readOnly
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-12 py-4 text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Preferred Position */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Preferred Position</label>
          <div className="relative">
            <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 pointer-events-none z-10" />
            <select
              value={selectedPosition}
              onChange={(e) => setSelectedPosition(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-12 py-4 text-white focus:outline-none focus:border-[#00FF57] transition-colors appearance-none cursor-pointer"
            >
              <option value="" className="bg-zinc-900">Select position</option>
              {positions.map((pos) => (
                <option key={pos} value={pos} className="bg-zinc-900">{pos}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Skill Level Slider */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">
            Skill Level: <span className="text-[#00FF57]">{skillLevel}/10</span>
          </label>
          <input
            type="range"
            min="1"
            max="10"
            value={skillLevel}
            onChange={(e) => setSkillLevel(parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #00FF57 0%, #00FF57 ${(skillLevel - 1) * 11.11}%, #27272a ${(skillLevel - 1) * 11.11}%, #27272a 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-zinc-600 mt-1">
            <span>Beginner</span>
            <span>Advanced</span>
            <span>Pro</span>
          </div>
        </div>

        {/* Availability Days */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Availability (Days)</label>
          <div className="flex gap-2 flex-wrap">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedDays.includes(day)
                    ? 'bg-[#00FF57] text-black'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* Preferred Time */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Preferred Time</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <select className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-12 py-4 text-white focus:outline-none focus:border-[#00FF57] transition-colors appearance-none cursor-pointer">
              <option value="" className="bg-zinc-900">Select time</option>
              <option value="morning" className="bg-zinc-900">Morning (6AM - 12PM)</option>
              <option value="afternoon" className="bg-zinc-900">Afternoon (12PM - 6PM)</option>
              <option value="evening" className="bg-zinc-900">Evening (6PM - 12AM)</option>
            </select>
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="text-sm text-zinc-400 mb-2 block">Bio / About Me</label>
          <div className="relative">
            <FileText className="absolute left-4 top-4 w-5 h-5 text-zinc-500" />
            <textarea
              placeholder="Tell us about yourself, your playing style, experience..."
              rows={4}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-12 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#00FF57] transition-colors resize-none"
            />
          </div>
        </div>

        {/* Register Button */}
        <button
          onClick={onRegister}
          className="w-full bg-gradient-to-br from-[#00FF57] to-[#00cc44] rounded-xl py-4 text-black font-medium shadow-[0_0_30px_rgba(0,255,87,0.3)] active:scale-98 transition-transform"
        >
          Register as Player
        </button>
      </div>
    </div>
  );
}
