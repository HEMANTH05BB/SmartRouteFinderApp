import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { InputPanel } from './components/InputPanel';
import { AlgorithmSelector } from './components/AlgorithmSelector';
import { ResultsPanel } from './components/ResultsPanel';
import { GraphVisualization } from './components/GraphVisualization';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { cityGraph, getNodesList } from './algorithms/graph';
import { bfs } from './algorithms/bfs';
import { dfs } from './algorithms/dfs';
import { ucs } from './algorithms/ucs';
import { astar } from './algorithms/astar';
import { Algorithm, SearchResult } from './algorithms/types';
import { motion } from 'motion/react';

function App() {
  const nodes = getNodesList(cityGraph);
  const [startNode, setStartNode] = useState<string>(nodes[0]);
  const [goalNode, setGoalNode] = useState<string>(nodes[nodes.length - 1]);
  const [algorithm, setAlgorithm] = useState<Algorithm>('ucs');
  const [result, setResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [executionTime, setExecutionTime] = useState(0);

  const handleSearch = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const startTime = performance.now();
      let searchResult: SearchResult;

      switch (algorithm) {
        case 'bfs':
          searchResult = bfs(cityGraph, startNode, goalNode);
          break;
        case 'dfs':
          searchResult = dfs(cityGraph, startNode, goalNode);
          break;
        case 'ucs':
          searchResult = ucs(cityGraph, startNode, goalNode);
          break;
        case 'astar':
          searchResult = astar(cityGraph, startNode, goalNode);
          break;
      }

      const endTime = performance.now();
      setExecutionTime(endTime - startTime);
      setResult(searchResult);
      setIsLoading(false);
    }, 400);
  };

  return (
    <div className="relative h-screen w-screen bg-slate-900 overflow-hidden font-sans text-slate-100 flex flex-col">
      {/* Top Application Bar */}
      <header className="relative z-20 h-16 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 flex items-center px-6 shadow-lg shrink-0 pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-sky-400 to-blue-600 p-2 rounded-lg shadow-lg shadow-sky-500/30">
            <Navigation className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            Smart Route Finder
          </h1>
          <div className="h-5 w-px bg-white/20 mx-3" />
          <span className="text-sm text-slate-400 font-medium">
            AI-powered urban path analysis
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative flex-1 w-full overflow-hidden flex">
        {/* Background Map Layer */}
        <div className="absolute inset-0 z-0">
          <GraphVisualization
            graph={cityGraph}
            highlightPath={result?.success ? result.path : []}
            startNode={startNode}
            goalNode={goalNode}
          />
        </div>

        {/* Foreground Interactive Layer */}
        <div className="relative z-10 flex w-full h-full justify-between p-6 pointer-events-none">
          
          {/* Left Sidebar */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-[22rem] h-full flex flex-col gap-5 pointer-events-auto overflow-y-auto overflow-x-hidden custom-scrollbar pb-6 pr-2"
          >
            <InputPanel
              nodes={nodes}
              startNode={startNode}
              goalNode={goalNode}
              onStartChange={setStartNode}
              onGoalChange={setGoalNode}
            />
            
            <AlgorithmSelector
              algorithm={algorithm}
              onAlgorithmChange={setAlgorithm}
              onSearch={handleSearch}
              isLoading={isLoading}
            />
          </motion.div>

          {/* Right Area */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="w-[22rem] h-full flex flex-col gap-5 pointer-events-auto overflow-y-auto pb-6 pl-2 custom-scrollbar"
          >
            <ResultsPanel result={result} algorithmName={algorithm} />
            
            <AnalyticsPanel
              result={result}
              algorithm={algorithm}
              executionTime={executionTime}
            />
          </motion.div>
        </div>
      </div>
      
      {/* Global CSS for scrollbar hiding/styling on panels */}
      <style>{`
        body {
          margin: 0;
          padding: 0;
          overflow: hidden;
          user-select: none;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}

export default App;