import { useEffect, useRef, useState } from "react";
import { Graph } from "../algorithms/types";

interface GraphVisualizationProps {
  graph: Graph;
  highlightPath?: string[];
  startNode?: string;
  goalNode?: string;
}

export function GraphVisualization({
  graph,
  highlightPath = [],
  startNode,
  goalNode,
}: GraphVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });
  const animationRef = useRef<number>();
  const progressRef = useRef<number>(0);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () =>
      window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    // Use normalized positions to spread across screen realistically
    const normalizedPositions: {
      [key: string]: { x: number; y: number };
    } = {
      A: { x: 0.3, y: 0.2 },
      B: { x: 0.5, y: 0.15 },
      C: { x: 0.25, y: 0.4 },
      D: { x: 0.45, y: 0.45 },
      E: { x: 0.7, y: 0.3 },
      F: { x: 0.35, y: 0.65 },
      G: { x: 0.55, y: 0.6 },
      H: { x: 0.8, y: 0.5 },
      I: { x: 0.4, y: 0.85 },
      J: { x: 0.65, y: 0.8 },
      K: { x: 0.85, y: 0.75 },
    };

    // Calculate actual pixel positions
    const nodePositions: {
      [key: string]: { x: number; y: number };
    } = {};

    const leftPanelSpace = 380; // Space for left sidebar (352px + paddings)
    const rightPanelSpace = 380; // Space for right sidebar
    const paddingY = Math.max(dimensions.height * 0.1, 80);

    // Ensure we don't end up with negative available width on smaller screens
    const availableWidth = Math.max(
      dimensions.width - leftPanelSpace - rightPanelSpace,
      200,
    );
    const availableHeight = Math.max(
      dimensions.height - paddingY * 2,
      200,
    );

    Object.keys(normalizedPositions).forEach((node) => {
      // Offset by leftPanelSpace to center the graph in the remaining area
      nodePositions[node] = {
        x:
          leftPanelSpace +
          normalizedPositions[node].x * availableWidth,
        y:
          paddingY +
          normalizedPositions[node].y * availableHeight,
      };
    });

    const render = () => {
      // Clear with dark map background
      ctx.fillStyle = "#0f172a"; // slate-900
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      // Draw topographic grid or subtle map lines for texture
      ctx.strokeStyle = "#1e293b"; // slate-800
      ctx.lineWidth = 1;
      for (let i = 0; i < dimensions.width; i += 60) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, dimensions.height);
        ctx.stroke();
      }
      for (let i = 0; i < dimensions.height; i += 60) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(dimensions.width, i);
        ctx.stroke();
      }

      progressRef.current = (progressRef.current + 1) % 1000;
      const dashOffset = -progressRef.current;

      // Draw all edges
      Object.entries(graph).forEach(([from, edges]) => {
        edges.forEach((edge) => {
          const start = nodePositions[from];
          const end = nodePositions[edge.to];

          // Don't draw twice for undirected-like graphs, just draw once
          // Actually, graph is directed/undirected, drawing over is fine
          const isHighlighted =
            highlightPath.length > 0 &&
            highlightPath.includes(from) &&
            highlightPath.includes(edge.to) &&
            Math.abs(
              highlightPath.indexOf(from) -
                highlightPath.indexOf(edge.to),
            ) === 1;

          ctx.beginPath();
          ctx.moveTo(start.x, start.y);
          ctx.lineTo(end.x, end.y);

          if (isHighlighted) {
            // Neon glowing path
            ctx.strokeStyle = "#38bdf8"; // sky-400
            ctx.lineWidth = 4;
            ctx.setLineDash([15, 10]);
            ctx.lineDashOffset = dashOffset;
            ctx.shadowColor = "#0ea5e9";
            ctx.shadowBlur = 10;
          } else {
            // Normal street line
            ctx.strokeStyle = "#334155"; // slate-700
            ctx.lineWidth = 2;
            ctx.setLineDash([]);
            ctx.shadowBlur = 0;
          }
          ctx.stroke();

          // Reset shadow & dash for text
          ctx.shadowBlur = 0;
          ctx.setLineDash([]);

          // Draw cost text
          if (!isHighlighted) {
            const midX = (start.x + end.x) / 2;
            const midY = (start.y + end.y) / 2;
            ctx.fillStyle = "#64748b"; // slate-500
            ctx.font = "12px Inter, sans-serif";
            ctx.fillText(edge.cost.toString(), midX, midY - 8);
          }
        });
      });

      // Draw nodes
      Object.entries(nodePositions).forEach(([node, pos]) => {
        const isInPath = highlightPath.includes(node);
        const isStart = node === startNode;
        const isGoal = node === goalNode;

        // Glow effect
        if (isStart || isGoal || isInPath) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 25, 0, 2 * Math.PI);
          ctx.fillStyle = isStart
            ? "rgba(34, 197, 94, 0.2)"
            : isGoal
              ? "rgba(239, 68, 68, 0.2)"
              : "rgba(56, 189, 248, 0.2)";
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 14, 0, 2 * Math.PI);

        if (isStart) {
          ctx.fillStyle = "#22c55e"; // green-500
          ctx.shadowColor = "#22c55e";
          ctx.shadowBlur = 15;
        } else if (isGoal) {
          ctx.fillStyle = "#ef4444"; // red-500
          ctx.shadowColor = "#ef4444";
          ctx.shadowBlur = 15;
        } else if (isInPath) {
          ctx.fillStyle = "#38bdf8"; // sky-400
          ctx.shadowColor = "#38bdf8";
          ctx.shadowBlur = 15;
        } else {
          ctx.fillStyle = "#1e293b"; // slate-800
          ctx.shadowBlur = 0;
        }

        ctx.fill();
        ctx.strokeStyle =
          isInPath || isStart || isGoal ? "#ffffff" : "#475569";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.shadowBlur = 0;
        ctx.fillStyle =
          isInPath || isStart || isGoal ? "#ffffff" : "#94a3b8";
        ctx.font = "bold 12px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node, pos.x, pos.y);
      });

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [graph, highlightPath, startNode, goalNode, dimensions]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-slate-900"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
    </div>
  );
}