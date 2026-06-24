import { useState } from 'react';
import { UserPlus } from 'lucide-react';

export default function PatientForm({ onSubmit, loading }) {
  const [form, setForm] = useState({ name: '', phone: '', priority: 'Normal' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onSubmit(form, () => setForm({ name: '', phone: '', priority: 'Normal' }));
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg">
      <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4 flex items-center gap-2">
        <UserPlus size={16} /> Register Patient
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-xs uppercase text-neutral-400 tracking-wider mb-1">
            Patient Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Alexander Mercer"
            className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-gold-500 transition"
          />
        </div>
        {/* Phone */}
        <div>
          <label className="block text-xs uppercase text-neutral-400 tracking-wider mb-1">
            Phone Number (Optional)
          </label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-gold-500 transition"
          />
        </div>
        {/* Priority */}
        <div>
          <label className="block text-xs uppercase text-neutral-400 tracking-wider mb-1">
            Priority Route
          </label>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            className="w-full bg-neutral-950 border border-neutral-800 rounded px-3 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-gold-500 transition"
          >
            <option value="Normal">Normal Track</option>
            <option value="Senior Citizen">Senior Citizen</option>
            <option value="Emergency">🚨 EMERGENCY TRIAGE</option>
          </select>
        </div>
        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !form.name.trim()}
          className="w-full bg-neutral-800 border border-neutral-700 text-gold-400 hover:bg-neutral-700 font-medium py-2.5 rounded text-sm uppercase tracking-wider transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : 'Inject into Queue Engine'}
        </button>
      </form>
    </div>
  );
}
