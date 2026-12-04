import { useEffect, useRef } from 'react';

// Normalized node coordinates (0..1) aligned with network intersections inside tech-light / tech-dark artwork.
// Entry nodes stay >= 0.09 and exit nodes <= 0.90 so sparks always ignite and dissolve within the artwork.
const NODES = [
  // Left ignition zone (0..3)
  { id: 0, x: 0.095, y: 0.77, role: 'entry' },
  { id: 1, x: 0.118, y: 0.65, role: 'entry' },
  { id: 2, x: 0.148, y: 0.54, role: 'entry' },
  { id: 3, x: 0.175, y: 0.74, role: 'entry' },

  // Mid-network relay nodes (4..18)
  { id: 4, x: 0.248, y: 0.61, role: 'relay' },
  { id: 5, x: 0.285, y: 0.44, role: 'relay' },
  { id: 6, x: 0.288, y: 0.78, role: 'relay' },
  { id: 7, x: 0.368, y: 0.63, role: 'relay' },
  { id: 8, x: 0.388, y: 0.52, role: 'relay' },
  { id: 9, x: 0.425, y: 0.335, role: 'relay' },
  { id: 10, x: 0.448, y: 0.595, role: 'relay' },
  { id: 11, x: 0.478, y: 0.448, role: 'relay' },
  { id: 12, x: 0.528, y: 0.315, role: 'relay' },
  { id: 13, x: 0.548, y: 0.55, role: 'relay' },
  { id: 14, x: 0.606, y: 0.33, role: 'relay' },
  { id: 15, x: 0.618, y: 0.48, role: 'relay' },
  { id: 16, x: 0.678, y: 0.375, role: 'relay' },
  { id: 17, x: 0.688, y: 0.585, role: 'relay' },
  { id: 18, x: 0.716, y: 0.29, role: 'relay' },

  // Right absorption zone (19..24)
  { id: 19, x: 0.788, y: 0.425, role: 'exit' },
  { id: 20, x: 0.812, y: 0.27, role: 'exit' },
  { id: 21, x: 0.848, y: 0.348, role: 'exit' },
  { id: 22, x: 0.868, y: 0.155, role: 'exit' },
  { id: 23, x: 0.878, y: 0.465, role: 'exit' },
  { id: 24, x: 0.896, y: 0.275, role: 'exit' },
];

// Multi-hop left-to-right paths through the network graph (with subtle quadratic curve offsets)
const ROUTES = [
  { nodes: [0, 3, 6, 10, 13, 17, 23], curve: 0.022 },
  { nodes: [0, 3, 4, 7, 11, 15, 19, 21], curve: -0.018 },
  { nodes: [1, 4, 8, 10, 15, 19, 24], curve: 0.02 },
  { nodes: [1, 4, 7, 13, 15, 21, 24], curve: -0.02 },
  { nodes: [2, 5, 9, 12, 14, 18, 22], curve: 0.018 },
  { nodes: [2, 5, 8, 11, 14, 16, 20, 22], curve: -0.016 },
  { nodes: [1, 2, 5, 11, 16, 20, 24], curve: 0.015 },
  { nodes: [3, 4, 9, 12, 16, 21, 24], curve: -0.015 },
  { nodes: [0, 6, 7, 11, 13, 19, 23], curve: 0.018 },
];

const PALETTES = {
  // Preserved Dark Theme spark appearance: cool-white, icy-blue & soft luminous warm accent
  dark: {
    core: [245, 250, 255],
    primary: [154, 208, 255],
    secondary: [226, 204, 158],
    lineAlpha: 0.22,
    tailAlpha: 0.56,
    coreAlpha: 0.9,
    haloAlpha: 0.34,
    nodeAlpha: 0.42,
    burstAlpha: 0.26,
  },
  // Light Theme warm golden sparkle palette: golden-yellow highlight core, champagne gold & soft amber
  light: {
    core: [255, 242, 194],
    primary: [224, 178, 86], // champagne gold
    secondary: [194, 136, 44], // soft amber
    lineAlpha: 0.22,
    tailAlpha: 0.54,
    coreAlpha: 0.9,
    haloAlpha: 0.38,
    nodeAlpha: 0.4,
    burstAlpha: 0.26,
  },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpRgb(c1, c2, t) {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `${r}, ${g}, ${b}`;
}

function interpolatePalette(darkWeight) {
  const l = PALETTES.light;
  const d = PALETTES.dark;
  return {
    core: lerpRgb(l.core, d.core, darkWeight),
    primary: lerpRgb(l.primary, d.primary, darkWeight),
    secondary: lerpRgb(l.secondary, d.secondary, darkWeight),
    lineAlpha: lerp(l.lineAlpha, d.lineAlpha, darkWeight),
    tailAlpha: lerp(l.tailAlpha, d.tailAlpha, darkWeight),
    coreAlpha: lerp(l.coreAlpha, d.coreAlpha, darkWeight),
    haloAlpha: lerp(l.haloAlpha, d.haloAlpha, darkWeight),
    nodeAlpha: lerp(l.nodeAlpha, d.nodeAlpha, darkWeight),
    burstAlpha: lerp(l.burstAlpha, d.burstAlpha, darkWeight),
  };
}

function getEdgeControlPoint(a, b, curveOffset) {
  const mx = (a.x + b.x) * 0.5;
  const my = (a.y + b.y) * 0.5;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  return {
    cx: mx - (dy / len) * curveOffset,
    cy: my + (dx / len) * curveOffset,
  };
}

function sampleQuadratic(a, b, ctrl, t) {
  const inv = 1 - t;
  return {
    x: inv * inv * a.x + 2 * inv * t * ctrl.cx + t * t * b.x,
    y: inv * inv * a.y + 2 * inv * t * ctrl.cy + t * t * b.y,
  };
}

function evaluateRoute(route, progress) {
  const segCount = route.nodes.length - 1;
  const scaled = Math.max(0, Math.min(segCount - 0.0001, progress * segCount));
  const segIdx = Math.floor(scaled);
  const localT = scaled - segIdx;
  const a = NODES[route.nodes[segIdx]];
  const b = NODES[route.nodes[segIdx + 1]];
  const sign = segIdx % 2 === 0 ? 1 : -1;
  const curve = route.curve * sign;
  const ctrl = getEdgeControlPoint(a, b, curve);
  const pos = sampleQuadratic(a, b, ctrl, localT);
  return { pos, segIdx, localT, a, b, ctrl, curve };
}

function createSpark(routeIdx, initialProgress = 0) {
  const route = ROUTES[routeIdx];
  const igniteDuration = 0.32 + Math.random() * 0.24;
  return {
    routeIdx,
    progress: initialProgress,
    igniteTimer: initialProgress > 0 ? 0 : igniteDuration,
    igniteDuration,
    speed: 0.145 + Math.random() * 0.095,
    radius: 1.05 + Math.random() * 0.65,
    brightness: 0.72 + Math.random() * 0.28,
    tailLength: 0.055 + Math.random() * 0.04,
    tone: Math.random() < 0.7 ? 'primary' : 'secondary',
    lastNodeIdx: Math.floor(initialProgress * (route.nodes.length - 1)),
  };
}

export default function DataFlowOverlay({ theme }) {
  const canvasRef = useRef(null);
  const targetWeightRef = useRef(theme === 'dark' ? 1 : 0);

  useEffect(() => {
    targetWeightRef.current = theme === 'dark' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let darkWeight = targetWeightRef.current;

    // Continuous simulation state preserved across theme switches
    const nodeGlows = NODES.map(() => 0);
    const edgeGlows = new Map();
    const bursts = [];
    const sparks = [
      createSpark(0, 0.18),
      createSpark(2, 0.42),
      createSpark(4, 0.64),
      createSpark(5, 0.81),
      createSpark(1, 0.08),
    ];
    let lastRouteIdx = 1;
    let nextEmitIn = 0.45;

    const clearCanvas = () => {
      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const triggerNodePulse = (nodeId, intensity, allowBurst) => {
      nodeGlows[nodeId] = Math.min(1, Math.max(nodeGlows[nodeId], intensity));
      if (allowBurst && bursts.length < 6 && Math.random() < 0.38) {
        bursts.push({
          nodeId,
          age: 0,
          duration: 0.48 + Math.random() * 0.24,
          maxRadius: 7 + Math.random() * 4.5,
          tone: Math.random() < 0.72 ? 'primary' : 'secondary',
        });
      }
    };

    const emitNextSpark = () => {
      let routeIdx = Math.floor(Math.random() * ROUTES.length);
      if (routeIdx === lastRouteIdx) {
        routeIdx = (routeIdx + 1 + Math.floor(Math.random() * (ROUTES.length - 1))) % ROUTES.length;
      }
      lastRouteIdx = routeIdx;
      const spark = createSpark(routeIdx, 0);
      sparks.push(spark);
      triggerNodePulse(ROUTES[routeIdx].nodes[0], 0.55, false);
    };

    const stepAndDraw = (now) => {
      if (motionQuery.matches || !isVisible || !isTabActive) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Smoothly transition theme palette without restarting or interrupting sparks
      const targetWeight = targetWeightRef.current;
      if (darkWeight !== targetWeight) {
        const step = dt / 0.4;
        if (Math.abs(targetWeight - darkWeight) <= step) darkWeight = targetWeight;
        else darkWeight += Math.sign(targetWeight - darkWeight) * step;
      }
      const palette = interpolatePalette(darkWeight);

      // Update emission timer with irregular intervals
      nextEmitIn -= dt;
      if (nextEmitIn <= 0 && sparks.length < 11) {
        emitNextSpark();
        nextEmitIn = 0.38 + Math.random() * 0.62;
      }

      // Decay node glows and edge glows smoothly
      for (let i = 0; i < nodeGlows.length; i += 1) {
        nodeGlows[i] = Math.max(0, nodeGlows[i] - dt * 1.45);
      }
      edgeGlows.forEach((entry, key) => {
        const nextIntensity = entry.intensity - dt * 1.8;
        if (nextIntensity <= 0.005) edgeGlows.delete(key);
        else entry.intensity = nextIntensity;
      });

      // Update bursts
      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        bursts[i].age += dt;
        if (bursts[i].age >= bursts[i].duration) {
          bursts.splice(i, 1);
        }
      }

      // Update sparks across ignite -> transmit -> absorb lifecycle
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        const route = ROUTES[s.routeIdx];

        if (s.igniteTimer > 0) {
          s.igniteTimer = Math.max(0, s.igniteTimer - dt);
          nodeGlows[route.nodes[0]] = Math.max(nodeGlows[route.nodes[0]], 0.45);
          continue;
        }

        s.progress += s.speed * dt;
        if (s.progress >= 1) {
          const exitNodeId = route.nodes[route.nodes.length - 1];
          triggerNodePulse(exitNodeId, 0.72, false);
          sparks.splice(i, 1);
          continue;
        }

        const evalInfo = evaluateRoute(route, s.progress);
        const edgeKey = `${evalInfo.a.id}-${evalInfo.b.id}`;
        const prevEdge = edgeGlows.get(edgeKey);
        const nextEdgeIntensity = Math.min(1, Math.max(prevEdge?.intensity || 0, 0.75 * s.brightness));
        edgeGlows.set(edgeKey, { intensity: nextEdgeIntensity, curve: evalInfo.curve });

        const segCount = route.nodes.length - 1;
        const currentNodeIdx = Math.round(s.progress * segCount);
        if (currentNodeIdx > s.lastNodeIdx && currentNodeIdx < route.nodes.length - 1) {
          s.lastNodeIdx = currentNodeIdx;
          triggerNodePulse(route.nodes[currentNodeIdx], 0.85 * s.brightness, true);
        }

        if (s.progress > 0.86) {
          const exitNodeId = route.nodes[route.nodes.length - 1];
          const approach = (s.progress - 0.86) / 0.14;
          nodeGlows[exitNodeId] = Math.max(nodeGlows[exitNodeId], approach * 0.7 * s.brightness);
        }
      }

      if (width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);
        const scale = Math.max(0.66, Math.min(1.15, width / 620));

        // 1. Subtle active connection illumination along energized network paths
        edgeGlows.forEach((entry, key) => {
          const [idA, idB] = key.split('-').map(Number);
          const a = NODES[idA];
          const b = NODES[idB];
          const ctrl = getEdgeControlPoint(a, b, entry.curve);
          ctx.beginPath();
          ctx.moveTo(a.x * width, a.y * height);
          ctx.quadraticCurveTo(ctrl.cx * width, ctrl.cy * height, b.x * width, b.y * height);
          ctx.strokeStyle = `rgba(${palette.primary}, ${(palette.lineAlpha * entry.intensity).toFixed(3)})`;
          ctx.lineWidth = 1.05 * scale;
          ctx.lineCap = 'round';
          ctx.stroke();
        });

        // 2. Node illumination pulses
        NODES.forEach((node, idx) => {
          const ambient = (Math.sin((now / 1000) * 0.85 + idx * 1.1) + 1) * 0.5 * 0.14;
          const glow = Math.min(1, nodeGlows[idx] + ambient);
          if (glow <= 0.04) return;

          const nx = node.x * width;
          const ny = node.y * height;
          const haloR = (3.4 + glow * 6.2) * scale;
          const grad = ctx.createRadialGradient(nx, ny, 0, nx, ny, haloR);
          grad.addColorStop(0, `rgba(${palette.core}, ${(0.28 * glow).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(${palette.primary}, ${(palette.nodeAlpha * glow).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${palette.primary}, 0)`);

          ctx.beginPath();
          ctx.arc(nx, ny, haloR, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        });

        // 3. Occasional tiny restrained energy bursts at connection nodes
        bursts.forEach((b) => {
          const node = NODES[b.nodeId];
          const t = b.age / b.duration;
          const ease = 1 - (1 - t) * (1 - t);
          const alpha = palette.burstAlpha * (1 - t);
          const ringR = (2.5 + ease * b.maxRadius) * scale;
          const rgb = b.tone === 'secondary' ? palette.secondary : palette.primary;

          ctx.beginPath();
          ctx.arc(node.x * width, node.y * height, ringR, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85 * scale;
          ctx.stroke();
        });

        // 4. Travelling electrical sparks
        sparks.forEach((s) => {
          const route = ROUTES[s.routeIdx];
          const rgb = s.tone === 'secondary' ? palette.secondary : palette.primary;

          if (s.igniteTimer > 0) {
            const p = 1 - s.igniteTimer / s.igniteDuration;
            const startNode = NODES[route.nodes[0]];
            const sx = startNode.x * width;
            const sy = startNode.y * height;
            const r = s.radius * scale * (0.35 + 0.65 * p);
            const alpha = p * s.brightness;
            const haloR = r * 4.2;

            const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloR);
            grad.addColorStop(0, `rgba(${palette.core}, ${(palette.coreAlpha * alpha).toFixed(3)})`);
            grad.addColorStop(0.35, `rgba(${rgb}, ${(palette.haloAlpha * alpha).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);

            ctx.beginPath();
            ctx.arc(sx, sy, haloR, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
            return;
          }

          const entryFade = Math.min(1, s.progress / 0.08);
          const absorbFactor = s.progress > 0.84 ? Math.max(0, (1 - s.progress) / 0.16) : 1;
          const lifeScale = 0.35 + 0.65 * absorbFactor;
          const alpha = entryFade * absorbFactor * s.brightness;

          if (alpha <= 0.01) return;

          const tailStart = Math.max(0, s.progress - s.tailLength * absorbFactor);
          const steps = 10;
          const pts = [];
          for (let k = 0; k <= steps; k += 1) {
            const u = tailStart + ((s.progress - tailStart) * k) / steps;
            pts.push(evaluateRoute(route, u).pos);
          }

          if (pts.length >= 2) {
            const headPt = pts[pts.length - 1];
            const tailPt = pts[0];
            const grad = ctx.createLinearGradient(
              tailPt.x * width,
              tailPt.y * height,
              headPt.x * width,
              headPt.y * height
            );
            grad.addColorStop(0, `rgba(${rgb}, 0)`);
            grad.addColorStop(0.65, `rgba(${rgb}, ${(palette.tailAlpha * 0.55 * alpha).toFixed(3)})`);
            grad.addColorStop(1, `rgba(${palette.core}, ${(palette.tailAlpha * alpha).toFixed(3)})`);

            ctx.beginPath();
            pts.forEach((pt, idx) => {
              const px = pt.x * width;
              const py = pt.y * height;
              if (idx === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            });
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.15 * scale * lifeScale;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          const head = evaluateRoute(route, s.progress).pos;
          const hx = head.x * width;
          const hy = head.y * height;
          const r = s.radius * scale * lifeScale;
          const haloR = r * 4.2;

          const headGrad = ctx.createRadialGradient(hx, hy, 0, hx, hy, haloR);
          headGrad.addColorStop(0, `rgba(${palette.core}, ${(palette.coreAlpha * alpha).toFixed(3)})`);
          headGrad.addColorStop(0.28, `rgba(${rgb}, ${(palette.haloAlpha * alpha).toFixed(3)})`);
          headGrad.addColorStop(1, `rgba(${rgb}, 0)`);

          ctx.beginPath();
          ctx.arc(hx, hy, haloR, 0, Math.PI * 2);
          ctx.fillStyle = headGrad;
          ctx.fill();
        });
      }

      rafId = requestAnimationFrame(stepAndDraw);
    };

    const syncLoop = () => {
      if (motionQuery.matches) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
        clearCanvas();
        return;
      }
      if (isVisible && isTabActive && !rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(stepAndDraw);
      } else if ((!isVisible || !isTabActive) && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        lastTime = 0;
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      syncLoop();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', syncLoop);

    syncLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', syncLoop);
    };
  }, []);

  return <canvas ref={canvasRef} className="data-flow-canvas" aria-hidden="true" />;
}
