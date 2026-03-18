import { MapPin, Target } from 'lucide-react';

interface InputPanelProps {
  nodes: string[];
  startNode: string;
  goalNode: string;
  onStartChange: (value: string) => void;
  onGoalChange: (value: string) => void;
}

export function InputPanel({
  nodes,
  startNode,
  goalNode,
  onStartChange,
  onGoalChange,
}: InputPanelProps) {
  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl space-y-5">
      <h2 className="text-lg font-semibold text-white">Route Selection</h2>
      
      <div className="space-y-4">
        <div className="relative group">
          <label htmlFor="start-node" className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-green-400" />
            Origin
          </label>
          <div className="relative">
            <select
              id="start-node"
              value={startNode}
              onChange={(e) => onStartChange(e.target.value)}
              className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all cursor-pointer hover:bg-white/10"
            >
              {nodes.map((node) => (
                <option key={node} value={node} className="bg-slate-800 text-white">
                  Location {node}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="relative group">
          <label htmlFor="goal-node" className="flex items-center gap-2 text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wider">
            <Target className="w-3.5 h-3.5 text-red-400" />
            Destination
          </label>
          <div className="relative">
            <select
              id="goal-node"
              value={goalNode}
              onChange={(e) => onGoalChange(e.target.value)}
              className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all cursor-pointer hover:bg-white/10"
            >
              {nodes.map((node) => (
                <option key={node} value={node} className="bg-slate-800 text-white">
                  Location {node}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
