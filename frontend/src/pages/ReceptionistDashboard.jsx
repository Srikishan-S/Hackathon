import { useState, useEffect } from 'react';
import { socket } from '../services/socket';
import StatsCard from '../components/StatsCard';
import PatientForm from '../components/PatientForm';
import QueueTable from '../components/QueueTable';
import { SkipForward, Users, Clock, CheckCircle, Trash2 } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api/queue';


export default function ReceptionistDashboard() {
  const [state, setState] = useState({
    patients: [],
    waitingQueue: [],
    inProgressPatient: null,
    stats: { totalPatients: 0, patientsWaiting: 0, patientsCompleted: 0, averageConsultationTime: 15 },
    currentToken: 0
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    socket.on('queueUpdated', (updatedState) => {
      setState(updatedState);
    });

    socket.on('connect_error', () => {
      setError('Live socket pipeline sync failed. Attempting reconnect...');
    });

    const run = async () => {
      try {
        const res = await fetch(`${API_BASE}/state`);
        if (!res.ok) throw new Error('Failed to fetch queue state');
        const data = await res.json();
        setState(data);
      } catch {
        setError('Failed to pull baseline server architecture telemetry.');
      }
    };
    run();

    return () => {
      socket.off('queueUpdated');
      socket.off('connect_error');
    };
  }, []);



  const handleFormSubmit = async (formData, resetFormCallback) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Register failed');
      resetFormCallback();
    } catch {
      setError('Error committing patient records to cluster.');
    } finally {
      setLoading(false);
    }
  };

  const handleCallNext = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/next`, { method: 'POST' });
      if (!res.ok) throw new Error('Advance failed');
    } catch {
      setError('Failed to cycle queue forward safely.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetQueue = async () => {
    if (window.confirm('CRITICAL: Purge all active queue databases?')) {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_BASE}/reset`, { method: 'POST' });
        if (!res.ok) throw new Error('Reset failed');
      } catch {
        setError('Purge operation execution error.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-6 selection:bg-gold-500 selection:text-black">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-800 pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
            Queue Cure '26
          </h1>
          <p className="text-xs text-neutral-400 uppercase tracking-wider mt-1">Receptionist Desk Command Array</p>
        </div>
        <button 
          onClick={handleResetQueue} 
          className="p-2.5 rounded bg-neutral-900 border border-red-900/30 text-red-400 hover:bg-red-950/30 transition text-sm flex items-center gap-2 font-medium"
        >
          <Trash2 size={16} /> Reset Engine
        </button>
      </header>

      {error && (
        <div className="mb-6 p-4 bg-red-950/20 border border-red-800/40 text-red-300 text-sm rounded">
          {error}
        </div>
      )}

      {/* Metrics Layout Module */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Registers" value={state.stats.totalPatients} icon={Users} colorClass="text-gold-400" />
        <StatsCard title="In Waiting Pool" value={state.stats.patientsWaiting} icon={Clock} colorClass="text-amber-500" />
        <StatsCard title="Completed Sessions" value={state.stats.patientsCompleted} icon={CheckCircle} colorClass="text-emerald-500" />
        <StatsCard title="Dynamic Pace Monitor" icon={Clock}>
          <div className="text-2xl font-bold font-mono text-neutral-200 mt-2">
            {state.stats.averageConsultationTime} <span className="text-xs text-neutral-500 uppercase">Mins</span>
          </div>
        </StatsCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6 lg:col-span-1">
          {/* Main Action Controller */}
          <div className="bg-neutral-900 border-2 border-gold-500/20 p-6 rounded-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gold-500 text-black font-mono font-bold text-[10px] px-3 py-1 uppercase tracking-widest rounded-bl">
              Live Stage
            </div>
            <p className="text-xs uppercase text-neutral-400 tracking-wider">Active Patient Token</p>
            <div className="my-4">
              <span className="text-6xl font-black font-mono tracking-tighter text-gold-400">
                {state.inProgressPatient ? state.inProgressPatient.tokenNumber : '---'}
              </span>
            </div>
            <p className="text-sm font-medium text-neutral-300 truncate mb-6">
              {state.inProgressPatient ? `Name: ${state.inProgressPatient.name}` : 'No patient active'}
            </p>

            <button
              onClick={handleCallNext}
              disabled={loading}
              className="w-full bg-gradient-to-r from-gold-500 to-amber-600 text-neutral-950 font-bold py-4 px-4 rounded transition active:scale-[0.98] flex items-center justify-center gap-3 shadow-lg shadow-gold-500/5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SkipForward size={20} />
              <span className="uppercase tracking-wider">Advance Queue / Call Next</span>
            </button>
          </div>

          <PatientForm onSubmit={handleFormSubmit} loading={loading} />
        </div>

        <div className="lg:col-span-2">
          <QueueTable patients={state.patients} />
        </div>
      </div>
    </div>
  );
}