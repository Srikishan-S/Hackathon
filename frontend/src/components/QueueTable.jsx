import { useState } from 'react';
import { Search } from 'lucide-react';

export default function QueueTable({ patients = [] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tokenNumber.toString().includes(searchTerm)
  );

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6 flex flex-col h-full">
      {/* Header + Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
          Central Master Registry Log
        </h3>
        <div className="relative w-full sm:w-64">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
            <Search size={14} />
          </span>
          <input
            type="text"
            placeholder="Search token or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 text-xs rounded pl-9 pr-4 py-2 text-neutral-200 focus:outline-none focus:border-gold-500 transition"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-neutral-800 text-neutral-400 uppercase tracking-wider font-semibold">
              <th className="py-3 px-4">Token</th>
              <th className="py-3 px-4">Patient Parameters</th>
              <th className="py-3 px-4">Priority Status</th>
              <th className="py-3 px-4">System State</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/50">
            {filteredPatients.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-neutral-500 uppercase tracking-widest font-mono">
                  No records matching search criteria.
                </td>
              </tr>
            ) : (
              filteredPatients.map((patient) => (
                <tr key={patient._id} className="hover:bg-neutral-950/40 transition">
                  <td className="py-3 px-4 font-mono text-gold-400 font-bold text-sm">#{patient.tokenNumber}</td>
                  <td className="py-3 px-4">
                    <div className="font-medium text-neutral-200 text-sm">{patient.name}</div>
                    <div className="text-neutral-500 text-[11px] mt-0.5">{patient.phone || 'No contact saved'}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${
                      patient.priority === 'Emergency' ? 'bg-red-950 text-red-400 border border-red-900/50' :
                      patient.priority === 'Senior Citizen' ? 'bg-amber-950 text-amber-400 border border-amber-900/50' :
                      'bg-neutral-800 text-neutral-400'
                    }`}>
                      {patient.priority}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 font-medium ${
                      patient.status === 'In Progress' ? 'text-amber-400 font-bold' :
                      patient.status === 'Completed' ? 'text-neutral-500 line-through' :
                      'text-neutral-300'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        patient.status === 'In Progress' ? 'bg-amber-400 animate-pulse' :
                        patient.status === 'Completed' ? 'bg-neutral-600' : 'bg-neutral-400'
                      }`} />
                      {patient.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
