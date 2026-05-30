import { motion } from "motion/react";

interface CodeNode {
  name: string;
  connections: string[];
  x: number;
  y: number;
}

export function CodeMapVisualization() {
  const nodes: CodeNode[] = [
    { name: "main.rs", connections: ["auth.rs", "db.rs"], x: 50, y: 30 },
    { name: "auth.rs", connections: ["db.rs"], x: 20, y: 60 },
    { name: "db.rs", connections: [], x: 80, y: 60 },
  ];

  return (
    <div className="absolute bottom-4 right-4 w-80 h-64 glass-surface rounded-xl p-4 border border-glass-border">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-sovereign-purple animate-pulse" />
        <h4 className="text-xs font-mono uppercase tracking-wider">Code Map</h4>
      </div>
      
      <svg className="w-full h-full">
        {/* Draw connections */}
        {nodes.map((node, i) => 
          node.connections.map((conn, j) => {
            const target = nodes.find(n => n.name === conn);
            if (!target) return null;
            return (
              <motion.line
                key={`${i}-${j}`}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                x1={`${node.x}%`}
                y1={`${node.y}%`}
                x2={`${target.x}%`}
                y2={`${target.y}%`}
                stroke="rgba(139, 92, 246, 0.3)"
                strokeWidth="1"
              />
            );
          })
        )}
        
        {/* Draw nodes */}
        {nodes.map((node, i) => (
          <g key={i}>
            <motion.circle
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="4"
              fill="#8b5cf6"
              className="cursor-pointer"
            />
            <text
              x={`${node.x}%`}
              y={`${node.y + 8}%`}
              textAnchor="middle"
              className="text-[8px] fill-foreground/70 font-mono"
            >
              {node.name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
