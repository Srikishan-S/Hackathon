import { useState } from 'react';
import ReceptionistDashboard from './pages/ReceptionistDashboard';
import PatientWaitingRoom from './pages/PatientWaitingRoom';
import { ShieldAlert, MonitorPlay } from 'lucide-react';

export default function App() {
  const [view, setView] = useState('receptionist');

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-gold-500 selection:text-black">
      {/* Dev environment viewport switcher */}
      <div className="fixed bottom-4 right-4 z-50 bg-neutral-900 border border-neutral-800 p-1.5 rounded-lg shadow-2xl flex gap-1">
        <button 
          onClick={() => setView('receptionist')} 
          className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider font-bold transition flex items-center gap-1.5 ${
            view === 'receptionist' ? 'bg-gold-500 text-black' : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <ShieldAlert size={12} /> Desk Dashboard
        </button>
        <button 
          onClick={() => setView('patient')} 
          className={`px-3 py-1.5 rounded text-xs uppercase tracking-wider font-bold transition flex items-center gap-1.5 ${
            view === 'patient' ? 'bg-gold-500 text-black' : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <MonitorPlay size={12} /> TV Display
        </button>
      </div>

      {view === 'receptionist' ? <ReceptionistDashboard /> : <PatientWaitingRoom />}
    </div>
  );
}