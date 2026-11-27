import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  Play,
  Pause,
  AlertOctagon,
  RotateCcw,
  Scissors,
  Gauge,
  Flame,
  Droplets,
  ShieldAlert,
  CheckCircle2,
  Sliders,
  Info
} from 'lucide-react';
import { JSM_PROCESS_STAGES } from '../data/jsmManualData';
import type { JsmProcessStage } from '../data/jsmManualTypes';

type MachineState = 'RUNNING' | 'PAUSED' | 'SHEET_BREAK' | 'E_STOP';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  kind: 'pulp' | 'water' | 'steam' | 'shower';
}

export const JsmCylinderAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [machineState, setMachineState] = useState<MachineState>('RUNNING');
  const [speedMpm, setSpeedMpm] = useState<number>(150);
  const [steamBar, setSteamBar] = useState<number>(2.5);
  const [pressLoadKn, setPressLoadKn] = useState<number>(38);
  const [selectedStageId, setSelectedStageId] = useState<string>(JSM_PROCESS_STAGES[1].id);
  const [jumboRollKg, setJumboRollKg] = useState<number>(142);
  const [shiftProducedKg, setShiftProducedKg] = useState<number>(1140);
  const [rollCount, setRollCount] = useState<number>(5);

  const selectedStage: JsmProcessStage = useMemo(
    () => JSM_PROCESS_STAGES.find((s) => s.id === selectedStageId) || JSM_PROCESS_STAGES[0],
    [selectedStageId]
  );

  // Derived process engineering telemetry (Double-Felt boosts dewatering +3% vs Single-Felt)
  const telemetry = useMemo(() => {
    const drynessAfterPress = Math.min(48, Math.max(34, 35 + (pressLoadKn - 20) * 0.35));
    // Drying balance: higher speed increases moisture; higher steam & press load lowers moisture
    const moistureRaw =
      6.8 +
      (speedMpm - 150) * 0.032 -
      (steamBar - 2.5) * 1.45 -
      (pressLoadKn - 38) * 0.065;
    const finalMoisture = Math.min(13.5, Math.max(3.2, Number(moistureRaw.toFixed(1))));

    // 1.70m trim * 17 gsm * speed(m/min) * 60 / 1000 * 0.94 efficiency
    const outputKgPerHour =
      machineState === 'RUNNING'
        ? Math.round((1.7 * 17.5 * speedMpm * 60 * 0.94) / 1000)
        : 0;
    const projectedShiftKg = Math.round(((1.7 * 17.5 * speedMpm * 60 * 0.94) / 1000) * 7.6);
    const yankeeTempC = Math.round(98 + steamBar * 11.2);

    let moistureStatus: 'OPTIMAL' | 'WET' | 'OVERDRY' = 'OPTIMAL';
    if (finalMoisture > 8.2) moistureStatus = 'WET';
    else if (finalMoisture < 5.5) moistureStatus = 'OVERDRY';

    return {
      drynessAfterPress: drynessAfterPress.toFixed(1),
      finalMoisture,
      outputKgPerHour,
      projectedShiftKg,
      yankeeTempC,
      moistureStatus,
    };
  }, [speedMpm, steamBar, pressLoadKn, machineState]);

  // Ref store for high-FPS animation loop without resetting canvas state
  const simRef = useRef({
    angleCyl: 0,
    angleYankee: 0,
    angleReel: 0,
    feltPhase: 0,
    slurryPhase: 0,
    doctorOsc: 0,
    rollProgress: 0.48, // 0.15 .. 1.0
    breakProgress: 0,
    particles: [] as Particle[],
    lastTs: 0,
    kgAccumulator: 0,
  });

  // Sync interactive parameters into ref cleanly
  const paramsRef = useRef({
    machineState,
    speedMpm,
    steamBar,
    pressLoadKn,
    selectedStageId,
  });
  useEffect(() => {
    paramsRef.current = { machineState, speedMpm, steamBar, pressLoadKn, selectedStageId };
  }, [machineState, speedMpm, steamBar, pressLoadKn, selectedStageId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;

    // Seed ambient pulp & shower particles
    if (simRef.current.particles.length === 0) {
      for (let i = 0; i < 36; i++) {
        simRef.current.particles.push({
          x: 75 + Math.random() * 140,
          y: 230 + Math.random() * 75,
          vx: 0.3 + Math.random() * 0.5,
          vy: (Math.random() - 0.5) * 0.4,
          life: Math.random(),
          kind: 'pulp',
        });
      }
    }

    const renderFrame = (ts: number) => {
      const s = simRef.current;
      const p = paramsRef.current;
      const dt = s.lastTs ? Math.min(0.05, (ts - s.lastTs) / 1000) : 0.016;
      s.lastTs = ts;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = 960;
      const H = 400;
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }
      ctx.save();
      ctx.scale(dpr, dpr);

      // Speed multiplier
      const activeFactor =
        p.machineState === 'RUNNING'
          ? p.speedMpm / 145
          : p.machineState === 'SHEET_BREAK'
          ? (p.speedMpm / 145) * 0.55
          : 0;

      if (activeFactor > 0) {
        s.angleCyl += dt * 1.9 * activeFactor;
        s.angleYankee += dt * 1.05 * activeFactor;
        s.angleReel += dt * 2.2 * activeFactor;
        s.feltPhase = (s.feltPhase + dt * 78 * activeFactor) % 24;
        s.slurryPhase = (s.slurryPhase + dt * 55 * activeFactor) % 40;
        s.doctorOsc = Math.sin(ts * 0.009) * 3.5;

        if (p.machineState === 'RUNNING') {
          s.rollProgress += dt * 0.018 * activeFactor;
          s.kgAccumulator += dt * 4.5 * activeFactor;
          if (s.kgAccumulator >= 1) {
            const addKg = Math.floor(s.kgAccumulator);
            s.kgAccumulator -= addKg;
            setJumboRollKg((prev) => {
              const next = prev + addKg;
              if (next >= 280) {
                setRollCount((rc) => rc + 1);
                s.rollProgress = 0.12;
                return 25;
              }
              return next;
            });
            setShiftProducedKg((prev) => Math.min(2500, prev + addKg));
          }
          if (s.rollProgress > 1) s.rollProgress = 0.15;
        }
      }

      // 1. Background engineering blueprint / dark slate workshop backdrop
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, W, H);

      // Subtle coordinate grid
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.28)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }
      for (let gy = 0; gy < H; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(W, gy);
        ctx.stroke();
      }

      // Factory concrete floor line
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(0, 342, W, 58);
      ctx.strokeStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(0, 342);
      ctx.lineTo(W, 342);
      ctx.stroke();

      // Machine green steel main support frames (Authentic JSM industrial green paint)
      const drawGreenFrame = (x: number, y: number, w: number, h: number) => {
        ctx.fillStyle = '#2E7D32';
        ctx.strokeStyle = '#66BB6A';
        ctx.lineWidth = 1.4;
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);
      };

      // Left Wet-End & Vat Stand
      drawGreenFrame(52, 232, 235, 110);
      // Press & Upper Felt Frame
      drawGreenFrame(295, 155, 220, 187);
      // Yankee Pedestal Frame
      drawGreenFrame(535, 210, 150, 132);
      // Pope Reel Stand
      drawGreenFrame(772, 212, 130, 130);

      // JSM Embossed Cast Badge on Frame
      ctx.fillStyle = '#1B5E20';
      ctx.fillRect(575, 294, 72, 24);
      ctx.strokeStyle = '#81C784';
      ctx.strokeRect(575, 294, 72, 24);
      ctx.fillStyle = '#E8F5E9';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('JSM 54X', 611, 310);

      // ============================================================
      // STAGE 1: APPROACH FLOW PIPE & CYLINDER VAT
      // ============================================================
      // Approach inlet pipe
      ctx.fillStyle = '#164E63';
      ctx.fillRect(14, 260, 62, 28);
      ctx.strokeStyle = '#06B6D4';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(14, 260, 62, 28);

      // Flow arrows in inlet pipe
      ctx.fillStyle = '#38BDF8';
      for (let ax = 0; ax < 2; ax++) {
        const px = 22 + ((ax * 26 + s.slurryPhase * 0.6) % 44);
        ctx.beginPath();
        ctx.moveTo(px, 268);
        ctx.lineTo(px + 9, 274);
        ctx.lineTo(px, 280);
        ctx.fill();
      }

      // Vat basin cavity filled with dilute pulp slurry (0.25-0.38%)
      ctx.fillStyle = '#0E7490';
      ctx.beginPath();
      ctx.roundRect(70, 215, 200, 108, [4, 4, 24, 24]);
      ctx.fill();
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Overflow weir gate on left of Vat
      ctx.fillStyle = '#0891B2';
      ctx.fillRect(62, 222, 10, 90);

      // Animated pulp fibres suspended inside Vat
      ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
      for (const pt of s.particles) {
        if (pt.kind === 'pulp') {
          if (activeFactor > 0) {
            pt.x += pt.vx * activeFactor * 1.1;
            pt.y += Math.sin(ts * 0.005 + pt.x * 0.05) * 0.35;
            if (pt.x > 255) pt.x = 78;
          }
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ============================================================
      // STAGE 2: CYLINDER MOULD DRUM (Ø 1200 mm)
      // ============================================================
      const cylX = 205;
      const cylY = 236;
      const cylR = 64;

      // Cylinder body & brass/SS wire mesh outline
      ctx.save();
      ctx.translate(cylX, cylY);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(0, 0, cylR, 0, Math.PI * 2);
      ctx.fill();

      // Rotating internal spider spokes
      ctx.rotate(s.angleCyl);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * (cylR - 3), Math.sin(ang) * (cylR - 3));
        ctx.stroke();
      }
      // Wire mesh ring ticks
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, cylR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Center axle bearing
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.arc(cylX, cylY, 10, 0, Math.PI * 2);
      ctx.fill();

      // Formed wet fibre web wrapping top arc of Cylinder Mould (from Vat exit 195 deg up to Couch nip 270 deg)
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(cylX, cylY, cylR + 2, Math.PI * 0.85, Math.PI * 1.5);
      ctx.stroke();

      // Wire Cleaning Shower spray hitting descending right arc
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.5;
      for (let k = -2; k <= 2; k++) {
        ctx.beginPath();
        ctx.moveTo(286, 200);
        ctx.lineTo(cylX + cylR * 0.72 + k * 2, cylY - 12 + k * 4);
        ctx.stroke();
      }

      // ============================================================
      // STAGE 3 & 4: DOUBLE FELT (FELT ATAS & FELT BAWAH) + PRESS NIP
      // ============================================================
      // 1) FELT ATAS (Top / Pickup Endless Felt) Rolls
      const topFeltRolls = [
        { x: 205, y: 152, r: 19, color: '#64748B' }, // Couch Roll
        { x: 296, y: 102, r: 13, color: '#94A3B8' }, // Top Stretcher Roll
        { x: 406, y: 102, r: 13, color: '#94A3B8' }, // Top Felt Guide Roll
        { x: 438, y: 184, r: 20, color: '#475569' }, // Top Press Roll
        { x: 489, y: 208, r: 19, color: '#475569' }, // Yankee Pressure / Touch Roll
      ];

      // Closed circuit for FELT ATAS
      const topFeltPath: [number, number][] = [
        [186, 152],
        [205, 132],
        [296, 89],
        [406, 89],
        [458, 182],
        [502, 194],
        [488, 227],
        [438, 204],
        [205, 171],
      ];

      // 2) FELT BAWAH (Bottom Endless Press Felt) Rolls
      const bottomFeltRolls = [
        { x: 438, y: 229, r: 22, color: '#334155' }, // Bottom Press Roll (mates with Top Press Roll!)
        { x: 368, y: 294, r: 13, color: '#64748B' }, // Bottom Felt Guide Roll
        { x: 298, y: 294, r: 13, color: '#64748B' }, // Bottom Stretcher Roll
        { x: 382, y: 220, r: 11, color: '#94A3B8' }, // Bottom Lead-In Roll
      ];

      // Closed circuit for FELT BAWAH
      const bottomFeltPath: [number, number][] = [
        [382, 209],
        [438, 207],
        [460, 229],
        [438, 251],
        [372, 307],
        [298, 307],
        [285, 294],
        [372, 217],
      ];

      // Draw FELT ATAS (Cream/Stone band)
      ctx.strokeStyle = '#E7E5E4';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      topFeltPath.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = '#78716C';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 12]);
      ctx.lineDashOffset = -s.feltPhase;
      ctx.beginPath();
      topFeltPath.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw FELT BAWAH (Distinct Cool Blue-Slate band for Bottom Felt)
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      bottomFeltPath.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 12]);
      ctx.lineDashOffset = s.feltPhase; // Opposite loop return visual direction
      ctx.beginPath();
      bottomFeltPath.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw all Top & Bottom Felt Rolls
      [...topFeltRolls, ...bottomFeltRolls].forEach((fr, idx) => {
        ctx.save();
        ctx.translate(fr.x, fr.y);
        ctx.fillStyle = fr.color;
        ctx.beginPath();
        ctx.arc(0, 0, fr.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.rotate(s.angleCyl * (idx % 2 === 0 ? 1.8 : -1.8));
        ctx.strokeStyle = '#0F172A';
        ctx.beginPath();
        ctx.moveTo(-fr.r + 3, 0);
        ctx.lineTo(fr.r - 3, 0);
        ctx.stroke();
        ctx.restore();
      });

      // Wet Tissue Sheet sandwiched between FELT ATAS & FELT BAWAH at Press Nip (438, 205.5) -> Yankee Touch Nip
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(205, 171);
      ctx.lineTo(438, 205.5);
      ctx.lineTo(498, 206);
      ctx.stroke();

      // Top UHLE Vacuum Box + Label
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(322, 93, 54, 14);
      ctx.strokeStyle = '#7DD3FC';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(322, 93, 54, 14);
      ctx.fillStyle = '#E0F2FE';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TOP UHLE', 349, 103);

      // Top HP Felt Oscillating Shower
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(256, 118);
      ctx.lineTo(270, 96);
      ctx.stroke();

      // Bottom UHLE Vacuum Box + Label
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(314, 286, 48, 14);
      ctx.strokeStyle = '#7DD3FC';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(314, 286, 48, 14);
      ctx.fillStyle = '#E0F2FE';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BOT UHLE', 338, 296);

      // Bottom HP Felt Oscillating Shower
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(395, 268);
      ctx.lineTo(382, 288);
      ctx.stroke();

      // Clear Felt Atas & Felt Bawah tags directly on canvas
      ctx.font = 'bold 9px sans-serif';
      ctx.fillStyle = '#F5F5F4';
      ctx.textAlign = 'center';
      ctx.fillText('FELT ATAS (PICKUP)', 349, 80);
      ctx.fillStyle = '#93C5FD';
      ctx.fillText('FELT BAWAH (PRESS)', 336, 323);

      const yankeeX = 605;
      const yankeeY = 178;
      const yankeeR = 104;

      // Pneumatic Press Nip Loading Actuator pushing Bottom Press Roll upward
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(438, 274);
      ctx.lineTo(438, 251);
      ctx.stroke();

      // Press nip squeeze water droplets falling down into Save-All Pan
      if (activeFactor > 0) {
        const dropOffset = (ts * 0.08 * activeFactor) % 34;
        ctx.fillStyle = '#38BDF8';
        for (let d = 0; d < 4; d++) {
          const dy = 252 + ((dropOffset + d * 9) % 34);
          const dx = 446 + (d % 2) * 8;
          ctx.beginPath();
          ctx.arc(dx, dy, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // Save-all water tray under Double-Felt Press
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(418, 290, 56, 10);
      ctx.strokeStyle = '#38BDF8';
      ctx.strokeRect(418, 290, 56, 10);

      // ============================================================
      // STAGE 5: YANKEE DRYER CYLINDER & OVERHEAD CANOPY HOOD
      // ============================================================
      // Thermal glow proportional to steamBar
      const steamHeatAlpha = Math.min(0.42, Math.max(0.08, (p.steamBar - 0.8) * 0.12));
      const grad = ctx.createRadialGradient(
        yankeeX,
        yankeeY,
        yankeeR * 0.55,
        yankeeX,
        yankeeY,
        yankeeR + 18
      );
      grad.addColorStop(0, `rgba(249, 115, 22, ${steamHeatAlpha})`);
      grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(yankeeX, yankeeY, yankeeR + 18, 0, Math.PI * 2);
      ctx.fill();

      // Canopy Exhaust Hood on top of Yankee
      ctx.fillStyle = '#334155';
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(506, 132);
      ctx.lineTo(525, 58);
      ctx.lineTo(685, 58);
      ctx.lineTo(705, 132);
      ctx.arc(yankeeX, yankeeY, yankeeR + 10, -0.45, Math.PI + 0.45, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Steam exhaust stacks on Hood
      ctx.fillStyle = '#475569';
      ctx.fillRect(558, 26, 26, 32);
      ctx.fillRect(626, 26, 26, 32);
      if (activeFactor > 0 || p.steamBar > 1.2) {
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
        ctx.lineWidth = 2;
        for (let st = 0; st < 2; st++) {
          const sx = st === 0 ? 571 : 639;
          const wave = Math.sin(ts * 0.006 + st) * 4;
          ctx.beginPath();
          ctx.moveTo(sx, 24);
          ctx.quadraticCurveTo(sx + wave, 14, sx - wave, 4);
          ctx.stroke();
        }
      }

      // Main Yankee Dryer Mirror Cast-Iron Drum
      ctx.save();
      ctx.translate(yankeeX, yankeeY);
      const metalGrad = ctx.createLinearGradient(-yankeeR, -yankeeR, yankeeR, yankeeR);
      metalGrad.addColorStop(0, '#CBD5E1');
      metalGrad.addColorStop(0.5, '#F1F5F9');
      metalGrad.addColorStop(1, '#94A3B8');
      ctx.fillStyle = metalGrad;
      ctx.beginPath();
      ctx.arc(0, 0, yankeeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Rotating internal ribs / spokes on Yankee
      ctx.rotate(s.angleYankee);
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.35)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (yankeeR - 10), Math.sin(a) * (yankeeR - 10));
        ctx.stroke();
      }
      // Steam ring
      ctx.strokeStyle = 'rgba(234, 88, 12, 0.35)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, yankeeR * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Center Steam Rotary Joint Hub
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.arc(yankeeX, yankeeY, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7ED';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${p.steamBar.toFixed(1)}b`, yankeeX, yankeeY + 3);

      // Tissue Sheet wrapped tightly around Yankee top arc from Press Nip (~155 deg) clockwise to Doctor Blade (~25 deg)
      ctx.strokeStyle = '#FEF9C3';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(yankeeX, yankeeY, yankeeR + 2, Math.PI * 0.88, Math.PI * 2.12);
      ctx.stroke();

      // ============================================================
      // STAGE 6: CREPING DOCTOR BLADE ASSEMBLY
      // ============================================================
      const docX = yankeeX + Math.cos(0.36) * yankeeR; // ~702
      const docY = yankeeY + Math.sin(0.36) * yankeeR; // ~215

      // Blade holder & angled steel doctor blade contacting Yankee
      ctx.save();
      ctx.translate(docX, docY + s.doctorOsc * 0.35);
      // Blade tip
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(28, 18);
      ctx.stroke();
      // Pneumatic holder block
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.2;
      ctx.fillRect(16, 12, 24, 14);
      ctx.strokeRect(16, 12, 24, 14);
      ctx.restore();

      // ============================================================
      // STAGE 7: CREPED SHEET PATH -> GUIDE ROLLS -> POPE REEL JUMBO ROLL
      // ============================================================
      const guideX = 768;
      const guideY = 186;
      const popeDrumX = 812;
      const popeDrumY = 236;
      const popeDrumR = 24;

      const jumboX = 862;
      const jumboY = 205;
      const jumboR = 22 + s.rollProgress * 28; // Grows continuously 22px -> 50px

      // Tissue sheet leaving Doctor Blade
      if (p.machineState === 'SHEET_BREAK') {
        // Broken web falling cleanly into Broke Pit beneath Yankee!
        ctx.strokeStyle = '#FCA5A5';
        ctx.lineWidth = 3;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(docX, docY);
        ctx.quadraticCurveTo(docX + 12, docY + 45, docX + 6, 330);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('KERTAS PUTUS -> BROKE PIT', docX + 18, 326);
      } else {
        // Healthy micro-creped tissue web floating into Pope Reel
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(docX, docY);
        // Draw gentle creping wave path toward guide roll
        const steps = 12;
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const px = docX + (guideX - docX) * t;
          const py = docY + (guideY - docY) * t + Math.sin(t * 18 + ts * 0.02 * activeFactor) * 1.8;
          ctx.lineTo(px, py);
        }
        ctx.lineTo(popeDrumX + 14, popeDrumY - 18);
        ctx.lineTo(jumboX - jumboR * 0.72, jumboY + jumboR * 0.45);
        ctx.stroke();
      }

      // Guide Roll before Pope Reel
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.arc(guideX, guideY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Pope Reel Main Drum
      ctx.save();
      ctx.translate(popeDrumX, popeDrumY);
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(0, 0, popeDrumR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.rotate(s.angleReel);
      ctx.strokeStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(-popeDrumR + 3, 0);
      ctx.lineTo(popeDrumR - 3, 0);
      ctx.stroke();
      ctx.restore();

      // Winding Cream/Yellow Jumbo Roll (matching factory photo!)
      ctx.save();
      ctx.translate(jumboX, jumboY);
      const rollGrad = ctx.createRadialGradient(-6, -6, 6, 0, 0, jumboR);
      rollGrad.addColorStop(0, '#FEF9C3');
      rollGrad.addColorStop(0.75, '#FDE047');
      rollGrad.addColorStop(1, '#CA8A04');
      ctx.fillStyle = rollGrad;
      ctx.beginPath();
      ctx.arc(0, 0, jumboR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Concentric paper layers
      ctx.strokeStyle = 'rgba(161, 98, 7, 0.35)';
      ctx.lineWidth = 1;
      for (let lr = 14; lr < jumboR - 4; lr += 6) {
        ctx.beginPath();
        ctx.arc(0, 0, lr, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Steel Spool Core rotating
      ctx.rotate(-s.angleReel * 0.7);
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(8, 0);
      ctx.stroke();
      ctx.restore();

      // ============================================================
      // INTERACTIVE STAGE HOTSPOT MARKERS (1 .. 7)
      // ============================================================
      JSM_PROCESS_STAGES.forEach((st) => {
        const hx = st.hotspot.x * W;
        const hy = st.hotspot.y * H;
        const isActive = st.id === p.selectedStageId;

        if (isActive) {
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(hx, hy, 18 + Math.sin(ts * 0.008) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = isActive ? '#0284C7' : 'rgba(15, 23, 42, 0.88)';
        ctx.beginPath();
        ctx.arc(hx, hy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isActive ? '#E0F2FE' : '#64748B';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(st.stageNumber), hx, hy + 3.5);
      });

      // Stage concise top labels
      const labels = [
        { x: 105, y: 365, t: '1. VAT & APPROACH' },
        { x: 215, y: 365, t: '2. CYLINDER MOULD' },
        { x: 342, y: 365, t: '3. COUCH & FELT ATAS' },
        { x: 465, y: 365, t: '4. DOUBLE-FELT PRESS' },
        { x: 605, y: 365, t: '5. YANKEE DRYER' },
        { x: 724, y: 365, t: '6. CREPING BLADE' },
        { x: 855, y: 365, t: '7. POPE REEL' },
      ];
      ctx.font = 'bold 9.5px sans-serif';
      ctx.fillStyle = '#94A3B8';
      ctx.textAlign = 'center';
      labels.forEach((lb) => ctx.fillText(lb.t, lb.x, lb.y));

      ctx.restore();
      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Click handler on canvas to select closest machine stage hotspot
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    let closest = JSM_PROCESS_STAGES[0];
    let minDist = Infinity;
    for (const st of JSM_PROCESS_STAGES) {
      const dist = Math.hypot(st.hotspot.x - nx, st.hotspot.y - ny);
      if (dist < minDist) {
        minDist = dist;
        closest = st;
      }
    }
    if (minDist < 0.14) {
      setSelectedStageId(closest.id);
    }
  };

  const stateDisplay = {
    RUNNING: {
      label: '● BERJALAN NORMAL',
      cls: 'bg-emerald-950 text-emerald-300 border-emerald-600/60',
    },
    PAUSED: {
      label: '❚❚ STANDBY / DIJEDA',
      cls: 'bg-slate-800 text-slate-300 border-slate-600',
    },
    SHEET_BREAK: {
      label: '▲ KERTAS PUTUS — PERLU THREADING',
      cls: 'bg-amber-950 text-amber-300 border-amber-500/70',
    },
    E_STOP: {
      label: '■ EMERGENCY STOP AKTIF',
      cls: 'bg-red-950 text-red-300 border-red-600/80',
    },
  }[machineState];

  return (
    <div className="space-y-4">
      {/* Top Status & Action Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Simulasi Alur Mesin JSM Type 54X11320012 1/2 — Cylinder Mould Double Felt (Atas & Bawah)
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Klik nomor stasiun (1–7) langsung pada gambar mesin untuk memeriksa parameter Felt Atas, Felt Bawah & seluruh komponen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`px-2.5 py-1 rounded-md border text-xs font-bold font-mono whitespace-nowrap ${stateDisplay.cls}`}>
            {stateDisplay.label}
          </span>

          <button
            type="button"
            onClick={() =>
              setMachineState((prev) => (prev === 'RUNNING' ? 'PAUSED' : 'RUNNING'))
            }
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors whitespace-nowrap shrink-0"
          >
            {machineState === 'RUNNING' ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Jeda Mesin
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Jalankan Mesin
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              setMachineState((prev) =>
                prev === 'SHEET_BREAK' ? 'RUNNING' : 'SHEET_BREAK'
              )
            }
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
              machineState === 'SHEET_BREAK'
                ? 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-500'
                : 'bg-amber-950/80 hover:bg-amber-900 text-amber-200 border-amber-600/60'
            }`}
          >
            <Scissors className="w-3.5 h-3.5" />
            {machineState === 'SHEET_BREAK' ? 'Threading Ulang' : 'Simulasi Kertas Putus'}
          </button>

          <button
            type="button"
            onClick={() =>
              setMachineState((prev) => (prev === 'E_STOP' ? 'RUNNING' : 'E_STOP'))
            }
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
              machineState === 'E_STOP'
                ? 'bg-slate-700 hover:bg-slate-600 text-white border-slate-500'
                : 'bg-red-900/90 hover:bg-red-800 text-red-100 border-red-500'
            }`}
          >
            {machineState === 'E_STOP' ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" /> Reset E-Stop
              </>
            ) : (
              <>
                <AlertOctagon className="w-3.5 h-3.5" /> Emergency Stop
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Two-Zone Simulation Layout: Stage Canvas + Live Control Deck */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Interactive Canvas Stage */}
        <div className="xl:col-span-8 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="relative w-full">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-auto block cursor-pointer select-none"
              style={{ aspectRatio: '960 / 400' }}
              title="Klik nomor stasiun (1-7) untuk melihat detail proses"
            />
          </div>

          {/* Stage Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-slate-800 bg-slate-900/90 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            {JSM_PROCESS_STAGES.map((st) => {
              const active = st.id === selectedStageId;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStageId(st.id)}
                  className={`px-2 py-2 text-left transition-colors ${
                    active
                      ? 'bg-sky-950/80 text-sky-200 border-t-2 border-t-sky-400'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-sky-400">
                    {st.code}
                  </div>
                  <div className="text-[11px] font-semibold leading-tight truncate">
                    {st.name.split('(')[0].replace('Approach Flow, ', '')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Control & Telemetry Deck */}
        <div className="xl:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-2">
              <Sliders className="w-4 h-4 text-sky-400" />
              <span>Panel Kontrol Operasi Simulasi</span>
            </div>

            {/* Slider 1: Speed */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-sky-400" /> Kecepatan Mesin
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {speedMpm} MPM
                </span>
              </div>
              <input
                type="range"
                min={80}
                max={200}
                step={5}
                value={speedMpm}
                onChange={(e) => setSpeedMpm(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>80 MPM</span>
                <span>Standar: 110–175</span>
                <span>200 MPM</span>
              </div>
            </div>

            {/* Slider 2: Yankee Steam Pressure */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-orange-400" /> Steam Yankee Dryer
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {steamBar.toFixed(1)} Bar ({telemetry.yankeeTempC}°C)
                </span>
              </div>
              <input
                type="range"
                min={1.0}
                max={3.8}
                step={0.1}
                value={steamBar}
                onChange={(e) => setSteamBar(Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1.0 Bar</span>
                <span>Normal: 1.5–3.5</span>
                <span>3.8 Bar</span>
              </div>
            </div>

            {/* Slider 3: Press Nip Pressure */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Tekanan Press Nip
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {pressLoadKn} kN/m (Dry {telemetry.drynessAfterPress}%)
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={55}
                step={1}
                value={pressLoadKn}
                onChange={(e) => setPressLoadKn(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>20 kN/m</span>
                <span>Normal: 25–45</span>
                <span>55 kN/m</span>
              </div>
            </div>
          </div>

          {/* Live Readout Grid (Single-elevation bordered boxes, tabular-nums) */}
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-800">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Output Saat Ini</div>
              <div className="text-base font-bold font-mono text-emerald-400 tabular-nums">
                {telemetry.outputKgPerHour} Kg/jam
              </div>
              <div className="text-[10px] text-slate-500 font-mono tabular-nums">
                Proyeksi: {telemetry.projectedShiftKg.toLocaleString('id-ID')} Kg/shift
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Estimasi Moisture</div>
              <div
                className={`text-base font-bold font-mono tabular-nums ${
                  telemetry.moistureStatus === 'OPTIMAL'
                    ? 'text-emerald-400'
                    : telemetry.moistureStatus === 'WET'
                    ? 'text-amber-400'
                    : 'text-red-400'
                }`}
              >
                {telemetry.finalMoisture}%
              </div>
              <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                {telemetry.moistureStatus === 'OPTIMAL' ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Optimal (6–8%)</span>
                  </>
                ) : telemetry.moistureStatus === 'WET' ? (
                  <>
                    <ShieldAlert className="w-3 h-3 text-amber-400" />
                    <span>Terlalu Basah</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-3 h-3 text-red-400" />
                    <span>Terlalu Kering</span>
                  </>
                )}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Roll Pope Reel (#{rollCount})</div>
              <div className="text-base font-bold font-mono text-amber-300 tabular-nums">
                {jumboRollKg} / 280 Kg
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${Math.min(100, Math.round((jumboRollKg / 280) * 100))}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Akumulasi Shift</div>
              <div className="text-base font-bold font-mono text-sky-400 tabular-nums">
                {shiftProducedKg.toLocaleString('id-ID')} Kg
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                Target: 2.000 Kg / Shift
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Stage Deep Technical Inspector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono text-sky-400 font-bold">
              STASIUN {selectedStage.stageNumber} · {selectedStage.code} · {selectedStage.zone}
            </div>
            <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
              {selectedStage.name}
            </h4>
          </div>
          <div className="text-xs text-slate-300 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg">
            Penanggung Jawab: <strong className="text-emerald-300">{selectedStage.picRole}</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3">
          <div className="lg:col-span-7 space-y-3 text-xs text-slate-300 leading-relaxed">
            <div>
              <span className="font-bold text-slate-100">Fungsi Utama: </span>
              {selectedStage.functionSummary}
            </div>
            <div>
              <span className="font-bold text-slate-100">Mekanisme Kerja Cylinder Mould JSM: </span>
              {selectedStage.workingMechanism}
            </div>
            <div className="bg-amber-950/40 border border-amber-700/50 rounded-lg p-3 flex items-start gap-2.5 text-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Peringatan K3 & Keselamatan: </span>
                {selectedStage.safetyWarning}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
              <div className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-sky-400" />
                Parameter Standar Stasiun
              </div>
              <div className="divide-y divide-slate-800/80 text-xs">
                {selectedStage.targetParameters.map((tp, idx) => (
                  <div key={idx} className="py-1.5 flex items-center justify-between gap-2">
                    <span className="text-slate-400">{tp.label}</span>
                    <span className="font-mono font-bold text-sky-300 tabular-nums">
                      {tp.value} {tp.unit || ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
              <div className="text-xs font-bold text-slate-200 mb-1.5">
                Pemeriksaan Rutin Operator
              </div>
              <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                {selectedStage.routineChecks.map((rc, idx) => (
                  <li key={idx}>{rc}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
