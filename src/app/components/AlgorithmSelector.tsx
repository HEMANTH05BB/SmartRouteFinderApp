import { Search, Compass } from 'lucide-react';
import { Algorithm } from '../algorithms/types';

interface AlgorithmSelectorProps {
  algorithm: Algorithm;
  onAlgorithmChange: (value: Algorithm) => void;
  onSearch: () => void;
  isLoading: boolean;
}

const algorithms = [
  {
    id: 'bfs' as Algorithm,
    name: 'Breadth-First Search',
    description: 'Level by level exploration',
  },
  {
    id: 'dfs' as Algorithm,
    name: 'Depth-First Search',
    description: 'Deepest branch exploration first',
  },
  {
    id: 'ucs' as Algorithm,
    name: 'Uniform Cost Search',
    description: 'Guarantees lowest cost path',
  },
  {
    id: 'astar' as Algorithm,
    name: 'A* Search',
    description: 'Heuristic optimized routing',
  },
];

export function AlgorithmSelector({
  algorithm,
  onAlgorithmChange,
  onSearch,
  isLoading,
}: AlgorithmSelectorProps) {
  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl flex flex-col gap-5">
      <div className="flex items-center gap-2 text-white">
        <Compass className="w-4 h-4 text-sky-400" />
        <h2 className="text-lg font-semibold">Routing Engine</h2>
      </div>
      
      <div className="grid grid-cols-1 gap-3">
        {algorithms.map((algo) => (
          <label
            key={algo.id}
            className={`flex items-start p-3.5 rounded-xl cursor-pointer transition-all border ${
              algorithm === algo.id
                ? 'bg-sky-500/10 border-sky-500/50 shadow-[0_0_15px_rgba(14,165,233,0.15)]'
                : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
            }`}
          >
            <div className="flex items-center h-5">
              <input
                type="radio"
                name="algorithm"
                value={algo.id}
                checked={algorithm === algo.id}
                onChange={() => onAlgorithmChange(algo.id)}
                className="w-4 h-4 text-sky-500 bg-slate-800 border-slate-600 focus:ring-sky-500 focus:ring-offset-slate-900"
              />
            </div>
            <div className="ml-3">
              <span className={`block text-sm font-medium ${algorithm === algo.id ? 'text-sky-300' : 'text-slate-200'}`}>
                {algo.name}
              </span>
              <span className="block text-xs text-slate-400 mt-1">
                {algo.description}
              </span>
            </div>
          </label>
        ))}
      </div>

      <button
        onClick={onSearch}
        disabled={isLoading}
        className="relative group w-full mt-2 flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-medium rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:shadow-[0_0_30px_rgba(14,165,233,0.5)] overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        <Search className="w-5 h-5 relative z-10" />
        <span className="relative z-10">{isLoading ? 'Computing Route...' : 'Start Navigation'}</span>
      </button>
    </div>
  );
}
