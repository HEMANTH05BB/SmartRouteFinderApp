import { Activity, GitBranch, TrendingUp, Zap, Radar } from 'lucide-react';
import { SearchResult, Algorithm } from '../algorithms/types';

interface AnalyticsPanelProps {
  result: SearchResult | null;
  algorithm: Algorithm;
  executionTime: number;
}

export function AnalyticsPanel({ result, algorithm, executionTime }: AnalyticsPanelProps) {
  const getAlgorithmComplexity = (algo: Algorithm) => {
    const complexities = {
      bfs: 'O(V + E)',
      dfs: 'O(V + E)',
      ucs: 'O(E log V)',
      astar: 'O(E log V)',
    };
    return complexities[algo];
  };

  const getOptimalityGuarantee = (algo: Algorithm) => {
    const guarantees = {
      bfs: 'Optimal (unweighted)',
      dfs: 'Not guaranteed',
      ucs: 'Always optimal',
      astar: 'Admissible optimal',
    };
    return guarantees[algo];
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl space-y-5">
      <div className="flex items-center gap-2 text-white border-b border-white/10 pb-4">
        <Radar className="w-5 h-5 text-purple-400" />
        <h2 className="text-lg font-semibold">System Diagnostics</h2>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-1 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Activity className="w-8 h-8 text-sky-400" />
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-xs text-slate-400 uppercase tracking-wider mb-2">Scanned Nodes</span>
            <span className="text-2xl font-bold text-sky-300">
              {result ? result.nodesExplored : '—'}
            </span>
          </div>
        </div>

        <div className="col-span-1 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <Zap className="w-8 h-8 text-yellow-400" />
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-xs text-slate-400 uppercase tracking-wider mb-2">Compute Time</span>
            <span className="text-2xl font-bold text-yellow-300">
              {executionTime > 0 ? `${executionTime.toFixed(1)}ms` : '—'}
            </span>
          </div>
        </div>

        <div className="col-span-1 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <GitBranch className="w-8 h-8 text-purple-400" />
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-xs text-slate-400 uppercase tracking-wider mb-2">Complexity</span>
            <span className="text-sm font-mono font-bold text-purple-300 mt-1">
              {getAlgorithmComplexity(algorithm)}
            </span>
          </div>
        </div>

        <div className="col-span-1 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp className="w-8 h-8 text-emerald-400" />
          </div>
          <div className="flex flex-col relative z-10">
            <span className="text-xs text-slate-400 uppercase tracking-wider mb-2">Optimality</span>
            <span className="text-sm font-medium text-emerald-300 mt-1">
              {getOptimalityGuarantee(algorithm)}
            </span>
          </div>
        </div>
      </div>

      {result && result.success && (
        <div className="mt-2 p-4 bg-sky-500/10 border border-sky-500/20 rounded-xl shadow-[inset_0_0_20px_rgba(14,165,233,0.05)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-sky-400 uppercase tracking-wider">Efficiency Ratio</span>
            <span className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-blue-400">
              {((result.path.length / result.nodesExplored) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-slate-800/50 rounded-full h-1.5 mt-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-sky-400 to-blue-500 h-1.5 rounded-full shadow-[0_0_10px_rgba(56,189,248,0.5)]" 
              style={{ width: `${Math.min(((result.path.length / result.nodesExplored) * 100), 100)}%` }} 
            />
          </div>
        </div>
      )}
    </div>
  );
}
