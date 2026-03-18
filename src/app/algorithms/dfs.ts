import { Graph, SearchResult } from './types';

export const dfs = (graph: Graph, start: string, goal: string): SearchResult => {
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

  const stack: string[] = [start];
  const visited = new Set<string>([start]);
  const parent = new Map<string, string>();
  const costMap = new Map<string, number>([[start, 0]]);
  let nodesExplored = 0;

  while (stack.length > 0) {
    const current = stack.pop()!;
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
        cost: costMap.get(goal)!,
        nodesExplored,
        success: true,
      };
    }

    for (const edge of graph[current]) {
      if (!visited.has(edge.to)) {
        visited.add(edge.to);
        parent.set(edge.to, current);
        costMap.set(edge.to, costMap.get(current)! + edge.cost);
        stack.push(edge.to);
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
