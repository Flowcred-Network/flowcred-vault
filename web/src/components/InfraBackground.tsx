import React, { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  label: string;
  color: string;
  pulse: number;
  pulseSpeed: number;
}

interface Packet {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
  size: number;
}

const NODE_LABELS = [
  "Creator", "AI Agent", "Stellar", "x402", "USDC",
  "Soroban", "Vault", "Facilitator", "MCP", "Browser",
  "Registry", "FlowCred",
];

const NODE_COLORS = [
  "#8b5cf6", "#a78bfa", "#06b6d4", "#8b5cf6", "#10b981",
  "#6366f1", "#a78bfa", "#f59e0b", "#8b5cf6", "#06b6d4",
  "#8b5cf6", "#c026d3",
];

export default function InfraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);
  const packetsRef = useRef<Packet[]>([]);
  const connectionsRef = useRef<[number, number][]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Init nodes
    const count = NODE_LABELS.length;
    nodesRef.current = NODE_LABELS.map((label, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: label === "FlowCred" ? 18 : label === "Stellar" || label === "x402" ? 14 : 10,
      label,
      color: NODE_COLORS[i],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.02,
    }));

    // Fixed connections — the payment flow graph
    connectionsRef.current = [
      [0, 6], [0, 11], // Creator → Vault, FlowCred
      [1, 8], [1, 11], // AI Agent → MCP, FlowCred
      [11, 6], [11, 3], // FlowCred → Vault, x402
      [3, 7], [3, 2],  // x402 → Facilitator, Stellar
      [7, 2], [7, 4],  // Facilitator → Stellar, USDC
      [2, 5], [2, 4],  // Stellar → Soroban, USDC
      [5, 10],          // Soroban → Registry
      [6, 10],          // Vault → Registry
      [9, 3],           // Browser → x402
      [8, 1],           // MCP → AI Agent
      [4, 0],           // USDC → Creator
    ];

    // Spawn packets along connections
    const spawnPacket = () => {
      const conn = connectionsRef.current[
        Math.floor(Math.random() * connectionsRef.current.length)
      ];
      packetsRef.current.push({
        fromNode: conn[0],
        toNode: conn[1],
        progress: 0,
        speed: 0.004 + Math.random() * 0.006,
        color: NODE_COLORS[conn[0]],
        size: 2.5 + Math.random() * 2,
      });
    };

    // Seed initial packets
    for (let i = 0; i < 12; i++) spawnPacket();

    let frame = 0;

    const draw = () => {
      animRef.current = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const nodes = nodesRef.current;
      frame++;

      // Spawn new packets periodically
      if (frame % 40 === 0) spawnPacket();

      // Move nodes (gentle float)
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += n.pulseSpeed;
        if (n.x < 60 || n.x > canvas.width - 60) n.vx *= -1;
        if (n.y < 60 || n.y > canvas.height - 60) n.vy *= -1;
      });

      // Draw connections
      connectionsRef.current.forEach(([a, b]) => {
        const na = nodes[a];
        const nb = nodes[b];
        const grad = ctx.createLinearGradient(na.x, na.y, nb.x, nb.y);
        grad.addColorStop(0, na.color + "55");
        grad.addColorStop(1, nb.color + "55");
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // Draw packets
      packetsRef.current = packetsRef.current.filter((p) => {
        p.progress += p.speed;
        if (p.progress >= 1) return false;

        const from = nodes[p.fromNode];
        const to = nodes[p.toNode];
        const x = from.x + (to.x - from.x) * p.progress;
        const y = from.y + (to.y - from.y) * p.progress;

        // Glow trail
        const trail = ctx.createRadialGradient(x, y, 0, x, y, p.size * 4);
        trail.addColorStop(0, p.color + "ee");
        trail.addColorStop(1, p.color + "00");
        ctx.beginPath();
        ctx.arc(x, y, p.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = trail;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        return true;
      });

      // Draw nodes
      nodes.forEach((n) => {
        const pulseRadius = n.radius + Math.sin(n.pulse) * 3;

        // Outer glow ring
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, pulseRadius * 4.5);
        glow.addColorStop(0, n.color + "66");
        glow.addColorStop(1, n.color + "00");
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseRadius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Node circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, pulseRadius, 0, Math.PI * 2);
        ctx.fillStyle = n.color + "33";
        ctx.fill();
        ctx.strokeStyle = n.color + "bb";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Label
        ctx.font = `${n.radius > 14 ? "11px" : "9px"} monospace`;
        ctx.fillStyle = n.color + "cc";
        ctx.textAlign = "center";
        ctx.fillText(n.label, n.x, n.y + pulseRadius + 14);
      });
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.85 }}
    />
  );
}
