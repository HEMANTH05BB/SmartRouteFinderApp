import { CheckCircle2, XCircle, ArrowRight, Activity, Map, Milestone } from 'lucide-react';
import { SearchResult } from '../algorithms/types';

interface ResultsPanelProps {
  result: SearchResult | null;
  algorithmName: string;
}

const algorithmNames: { [key: string]: string } = {
  bfs: 'Breadth-First Navigation',
  dfs: 'Depth-First Navigation',
  ucs: 'Uniform Cost Navigation',
  astar: 'A* Navigation',
};

export function ResultsPanel({ result, algorithmName }: ResultsPanelProps) {
  if (!result) {
    return (
      <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col items-center justify-center min-h-[250px] text-center">
        <Map className="w-12 h-12 text-slate-600 mb-4" />
        <h2 className="text-lg font-semibold text-slate-300">Awaiting Orders</h2>
        <p className="text-sm text-slate-500 mt-2 max-w-xs">
          Select origin and destination coordinates, then initialize routing sequence.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-white">
          <Milestone className="w-5 h-5 text-emerald-400" />
          Trip Details
        </h2>
        {result.success ? (
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-medium text-emerald-300">Route Established</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full">
            <XCircle className="w-4 h-4 text-red-400" />
            <span className="text-xs font-medium text-red-300">No Signal</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
        <span className="text-xs text-slate-400">Protocol</span>
        <span className="text-sm font-medium text-sky-300">{algorithmNames[algorithmName]}</span>
      </div>

      {result.success ? (
        <div className="space-y-4">
          <div className="bg-sky-500/10 border border-sky-500/20 rounded-xl p-5 shadow-[inset_0_0_20px_rgba(14,165,233,0.05)]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-sky-400 uppercase tracking-wider">Optimal Trajectory</span>
              <span className="text-xs font-medium text-sky-300 bg-sky-500/20 px-2 py-0.5 rounded-full">
                {result.path.length} Waypoints
              </span>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              {result.path.map((node, index) => (
                <div key={index} className="flex items-center group">
                  <div className="relative">
                    <div className="absolute inset-0 bg-sky-400 blur-md opacity-20 group-hover:opacity-50 transition-opacity" />
                    <div className="relative bg-slate-800 border border-sky-500/30 text-white px-3 py-1.5 rounded-lg font-mono text-sm shadow-lg">
                      {node}
                    </div>
                  </div>
                  {index < result.path.length - 1 && (
                    <ArrowRight className="w-4 h-4 mx-2 text-sky-500/50" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center">
              <span className="text-xs text-slate-400 uppercase tracking-wider mb-1">Fuel Cost</span>
              <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">
                {result.cost}
              </span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center">
              <span className="text-xs text-slate-400 uppercase tracking-wider mb-1">Distance</span>
              <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400">
                {result.path.length}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 text-center">
          <p className="text-sm text-red-300">
            {result.message || 'Unable to compute trajectory between these coordinates.'}
          </p>
        </div>
      )}
    </div>
  );
}
