import { Graph, SearchResult } from './types';

interface PriorityQueueItem {
  node: string;
  cost: number;
}

export const ucs = (graph: Graph, start: string, goal: string): SearchResult => {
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

  const priorityQueue: PriorityQueueItem[] = [{ node: start, cost: 0 }];
  const visited = new Set<string>();
  const parent = new Map<string, string>();
  const costMap = new Map<string, number>([[start, 0]]);
  let nodesExplored = 0;

  while (priorityQueue.length > 0) {
    priorityQueue.sort((a, b) => a.cost - b.cost);
    const { node: current, cost: currentCost } = priorityQueue.shift()!;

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
        cost: currentCost,
        nodesExplored,
        success: true,
      };
    }

    for (const edge of graph[current]) {
      const newCost = currentCost + edge.cost;
      
      if (!visited.has(edge.to)) {
        const existingCost = costMap.get(edge.to);
        
        if (existingCost === undefined || newCost < existingCost) {
          costMap.set(edge.to, newCost);
          parent.set(edge.to, current);
          priorityQueue.push({ node: edge.to, cost: newCost });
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
