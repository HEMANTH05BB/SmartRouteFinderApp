import { Graph, SearchResult, HeuristicMap } from './types';

interface PriorityQueueItem {
  node: string;
  gCost: number;
  fCost: number;
}

const heuristic: HeuristicMap = {
  'A': 14,
  'B': 12,
  'C': 11,
  'D': 8,
  'E': 6,
  'F': 9,
  'G': 5,
  'H': 3,
  'I': 7,
  'J': 2,
  'K': 0,
};

export const astar = (graph: Graph, start: string, goal: string): SearchResult => {
  if (!(start in graph) || !(goal in graph)) {
    return {
      path: [],
      cost: 0,
      nodesExplored: 0,
      success: false,
      message: 'Invalid start or goal node',
    };
  }

  if (start === goal) {
    return {
      path: [start],
      cost: 0,
      nodesExplored: 1,
      success: true,
    };
  }

  const h = (node: string): number => {
    return heuristic[node] || 0;
  };

  const priorityQueue: PriorityQueueItem[] = [
    { node: start, gCost: 0, fCost: h(start) }
  ];
  const visited = new Set<string>();
  const parent = new Map<string, string>();
  const gCostMap = new Map<string, number>([[start, 0]]);
  let nodesExplored = 0;

  while (priorityQueue.length > 0) {
    priorityQueue.sort((a, b) => a.fCost - b.fCost);
    const { node: current, gCost: currentGCost } = priorityQueue.shift()!;

    if (visited.has(current)) continue;
    visited.add(current);
    nodesExplored++;

    if (current === goal) {
      const path: string[] = [];
      let node = goal;
      while (node !== undefined) {
        path.unshift(node);
        node = parent.get(node)!;
      }

      return {
        path,
        cost: currentGCost,
        nodesExplored,
        success: true,
      };
    }

    for (const edge of graph[current]) {
      const newGCost = currentGCost + edge.cost;
      
      if (!visited.has(edge.to)) {
        const existingGCost = gCostMap.get(edge.to);
        
        if (existingGCost === undefined || newGCost < existingGCost) {
          gCostMap.set(edge.to, newGCost);
          parent.set(edge.to, current);
          const fCost = newGCost + h(edge.to);
          priorityQueue.push({ node: edge.to, gCost: newGCost, fCost });
        }
      }
    }
  }

  return {
    path: [],
    cost: 0,
    nodesExplored,
    success: false,
    message: 'No path found between nodes',
  };
};
