import { useState, useEffect } from 'react';
import { fetchSystemState } from '../services/api';
import { socket } from '../services/socket';
import { Monitor } from 'lucide-react';

export default function PatientWaitingRoom() {
  const [state, setState] = useState({
    waitingQueue: [],
    inProgressPatient: null,
    stats: { totalPatients: 0, patientsWaiting: 0, patientsCompleted: 0, averageConsultationTime: 15 },
    currentToken: 0
  });
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchSystemState()
      .then(setState)
      .catch(() => setError(true));

    socket.on('queueUpdated', (updatedState) => {
      setState(updatedState);
      setError(false);
    });

    socket.on('disconnect', () => setError(true));
    socket.on('connect', () => setError(false));

    return () => {
      socket.off('queueUpdated');
      socket.off('disconnect');
      socket.off('connect');
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-neutral-100 p-8 font-sans flex flex-col justify-between">
      <header className="flex justify-between items-center border-b border-neutral-900 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <h2 className="text-xl font-bold uppercase tracking-wider text-neutral-200">LUXÈ MEDICAL GROUP</h2>
            <p className="text-[10px] text-neutral-500 tracking-widest uppercase">Real-Time Patient Monitor Display</p>
          </div>
        </div>
        {error && (
          <div className="text-[10px] bg-red-950/40 border border-red-900/50 text-red-400 px-3 py-1.5 uppercase font-mono tracking-wider rounded">
            Network Sync Degraded - Reconnecting...
          </div>
        )}
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 my-8 flex-1">
        {/* Left Side Callout Display */}
        <div className="lg:col-span-1 flex flex-col gap-6 justify-center">
          <div className="bg-neutral-950 border border-neutral-900 p-8 rounded-xl flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
            <span className="text-xs uppercase text-neutral-400 tracking-widest mb-2 font-medium">Currently Called Token</span>
            <span className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-gold-300 to-gold-600 font-mono tracking-tighter my-2">
              {state.inProgressPatient ? state.inProgressPatient.tokenNumber : '---'}
            </span>
            <div className="bg-gold-500/10 text-gold-400 font-bold uppercase tracking-wider text-xs px-4 py-1.5 rounded-full border border-gold-500/20">
              {state.inProgressPatient ? 'Proceed to Consulting Suite' : 'Awaiting Next Cycle'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-950 border border-neutral-900 p-5 rounded-lg text-center">
              <span className="text-[11px] text-neutral-500 uppercase tracking-widest block mb-1">Queue Backlog</span>
              <span className="text-3xl font-mono font-bold text-amber-500">{state.stats.patientsWaiting}</span>
            </div>
            <div className="bg-neutral-950 border border-neutral-900 p-5 rounded-lg text-center">
              <span className="text-[11px] text-neutral-500 uppercase tracking-widest block mb-1">Dynamic Pace</span>
              <span className="text-3xl font-mono font-bold text-neutral-200">~{state.stats.averageConsultationTime}m</span>
            </div>
          </div>
        </div>

        {/* Right Running Schedule Sequence */}
        <div className="lg:col-span-2 bg-neutral-950 border border-neutral-900 rounded-xl p-6 flex flex-col">
          <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-900 pb-3 mb-4 flex items-center gap-2">
            <Monitor size={14} className="text-gold-500" /> Upcoming Queue Sequence
          </h3>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[55vh]">
            {state.waitingQueue.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <p className="text-sm font-mono text-neutral-500 uppercase tracking-widest">No Patients Waiting</p>
                <p className="text-xs text-neutral-600 mt-1 uppercase">All entries processed successfully.</p>
              </div>
            ) : (
              state.waitingQueue.map((patient, index) => {
                const tokensAhead = index;
                const calculatedWaitMinutes = tokensAhead * state.stats.averageConsultationTime;

                return (
                  <div 
                    key={patient._id} 
                    className={`flex items-center justify-between p-4 rounded border transition duration-300 ${
                      patient.priority === 'Emergency' 
                        ? 'bg-red-950/10 border-red-900/40' 
                        : 'bg-neutral-900/40 border-neutral-800'
                    }`}
                  >
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <span className="text-[10px] text-neutral-500 uppercase block font-mono">Token</span>
                        <span className={`text-2xl font-black font-mono tracking-tight ${
                          patient.priority === 'Emergency' ? 'text-red-400' : 'text-gold-400'
                        }`}>
                          #{patient.tokenNumber}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-neutral-200">{patient.name}</span>
                          {patient.priority !== 'Normal' && (
                            <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wide ${
                              patient.priority === 'Emergency' ? 'bg-red-500 text-black' : 'bg-amber-500 text-black'
                            }`}>
                              {patient.priority === 'Emergency' ? 'Urgent' : 'Priority'}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-neutral-500 uppercase tracking-wider block mt-0.5">
                          {tokensAhead === 0 ? 'Next Up' : `${tokensAhead} tokens ahead`}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-neutral-500 uppercase block">Est. Wait</span>
                      <span className={`text-base font-bold font-mono ${tokensAhead === 0 ? 'text-emerald-400' : 'text-neutral-300'}`}>
                        {tokensAhead === 0 ? 'Ready' : `${calculatedWaitMinutes} Mins`}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-neutral-900 pt-4 flex flex-col sm:flex-row justify-between text-[10px] text-neutral-600 uppercase tracking-wider">
        <span>Powered by Queue Cure Systems '26</span>
        <span>Please remain seated; display states synchronize instantly.</span>
      </footer>
    </div>
  );
}