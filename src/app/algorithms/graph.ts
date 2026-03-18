import { Graph } from './types';

export const cityGraph: Graph = {
  'A': [
    { to: 'B', cost: 4 },
    { to: 'C', cost: 2 },
  ],
  'B': [
    { to: 'A', cost: 4 },
    { to: 'D', cost: 5 },
    { to: 'E', cost: 10 },
  ],
  'C': [
    { to: 'A', cost: 2 },
    { to: 'D', cost: 8 },
    { to: 'F', cost: 3 },
  ],
  'D': [
    { to: 'B', cost: 5 },
    { to: 'C', cost: 8 },
    { to: 'E', cost: 2 },
    { to: 'G', cost: 6 },
  ],
  'E': [
    { to: 'B', cost: 10 },
    { to: 'D', cost: 2 },
    { to: 'H', cost: 3 },
  ],
  'F': [
    { to: 'C', cost: 3 },
    { to: 'G', cost: 7 },
    { to: 'I', cost: 4 },
  ],
  'G': [
    { to: 'D', cost: 6 },
    { to: 'F', cost: 7 },
    { to: 'H', cost: 4 },
    { to: 'J', cost: 5 },
  ],
  'H': [
    { to: 'E', cost: 3 },
    { to: 'G', cost: 4 },
    { to: 'K', cost: 6 },
  ],
  'I': [
    { to: 'F', cost: 4 },
    { to: 'J', cost: 8 },
  ],
  'J': [
    { to: 'G', cost: 5 },
    { to: 'I', cost: 8 },
    { to: 'K', cost: 3 },
  ],
  'K': [
    { to: 'H', cost: 6 },
    { to: 'J', cost: 3 },
  ],
};

export const getNodesList = (graph: Graph): string[] => {
  return Object.keys(graph).sort();
};

export const validateNode = (node: string, graph: Graph): boolean => {
  return node in graph;
};
