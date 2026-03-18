export interface Edge {
  to: string;
  cost: number;
}

export interface Graph {
  [node: string]: Edge[];
}

export interface SearchResult {
  path: string[];
  cost: number;
  nodesExplored: number;
  success: boolean;
  message?: string;
}

export interface HeuristicMap {
  [node: string]: number;
}

export type Algorithm = 'bfs' | 'dfs' | 'ucs' | 'astar';
