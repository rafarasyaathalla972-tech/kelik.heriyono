import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  AlertOctagon,
  RotateCcw,
  AlertTriangle,
  Sliders,
  Droplets,
  Gauge,
  Waves,
  Activity,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  Info,
} from 'lucide-react';
import { STOCK_PREP_FLOW_NODES } from '../data/stockPrepManualData';
import type { StockPrepFlowNode } from '../data/stockPrepManualTypes';

type LineState = 'RUNNING' | 'PAUSED' | 'CHOKING_BREAK' | 'E_STOP';

interface FlowDot {
  t: number;
  lane: 'top' | 'bottom' | 'ww';
  speedOffset: number;
}

export const StockPrepAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [lineState, setLineState] = useState<LineState>('RUNNING');
  const [pulperConsistency, setPulperConsistency] = useState<number>(3.6);
  const [targetSr, setTargetSr] = useState<number>(27);
  const [fanPumpFlow, setFanPumpFlow] = useState<number>(13.0);
  const [pmSpeedMpm, setPmSpeedMpm] = useState<number>(155);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(STOCK_PREP_FLOW_NODES[0].id);

  const [jumboKg, setJumboKg] = useState<number>(148);
  const [shiftKg, setShiftKg] = useState<number>(1180);
  const [rollCount, setRollCount] = useState<number>(5);

  const selectedNode: StockPrepFlowNode = useMemo(
    () => STOCK_PREP_FLOW_NODES.find((n) => n.id === selectedNodeId) || STOCK_PREP_FLOW_NODES[0],
    [selectedNodeId]
  );

  // Derived real-time process physics linking Stock Prep -> PM JSM Cylinder Mould
  const telemetry = useMemo(() => {
    // Basis weight flow balance: higher Fan Pump dilutes Vat consistency slightly
    const vatConsistency = Number(
      Math.max(0.18, Math.min(0.48, (0.3 * (13.0 / fanPumpFlow)) * (pulperConsistency / 3.6))).toFixed(2)
    );
    const id10DeltaP =
      lineState === 'CHOKING_BREAK'
        ? 0.72
        : Number((0.24 + Math.max(0, pulperConsistency - 3.2) * 0.16).toFixed(2));
    const refinerKw = Math.round(52 + (targetSr - 20) * 3.8);

    // Tissue speed & sheet output: 1.70m trim * 17 gsm * speed(m/min) * 60 / 1000 * 0.94 eff
    const kgPerHour =
      lineState === 'RUNNING' ? Math.round((1.7 * 17.2 * pmSpeedMpm * 60 * 0.94) / 1000) : 0;
    const projectedShiftKg = Math.round(((1.7 * 17.2 * pmSpeedMpm * 60 * 0.94) / 1000) * 7.6);

    let tissueQuality: 'OPTIMAL TISU' | 'TERLALU KAKU' | 'TERLALU LEMAH' = 'OPTIMAL TISU';
    if (targetSr > 31) tissueQuality = 'TERLALU KAKU';
    else if (targetSr < 23) tissueQuality = 'TERLALU LEMAH';

    let vatStatus: 'IDEAL (0.25–0.35%)' | 'TERLALU KENTAL' | 'TERLALU ENCER' = 'IDEAL (0.25–0.35%)';
    if (vatConsistency > 0.36) vatStatus = 'TERLALU KENTAL';
    else if (vatConsistency < 0.24) vatStatus = 'TERLALU ENCER';

    return {
      vatConsistency,
      id10DeltaP,
      refinerKw,
      kgPerHour,
      projectedShiftKg,
      tissueQuality,
      vatStatus,
    };
  }, [pulperConsistency, targetSr, fanPumpFlow, pmSpeedMpm, lineState]);

  const simRef = useRef({
    rotorAngle: 0,
    cylAngle: 0,
    yankeeAngle: 0,
    reelAngle: 0,
    feltPhase: 0,
    vibPhase: 0,
    rollProgress: 0.52,
    kgAcc: 0,
    lastTs: 0,
    dots: [] as FlowDot[],
  });

  const paramsRef = useRef({
    lineState,
    pulperConsistency,
    targetSr,
    fanPumpFlow,
    pmSpeedMpm,
    selectedNodeId,
    telemetry,
  });

  useEffect(() => {
    paramsRef.current = {
      lineState,
      pulperConsistency,
      targetSr,
      fanPumpFlow,
      pmSpeedMpm,
      selectedNodeId,
      telemetry,
    };
  }, [lineState, pulperConsistency, targetSr, fanPumpFlow, pmSpeedMpm, selectedNodeId, telemetry]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (simRef.current.dots.length === 0) {
      for (let i = 0; i < 24; i++) {
        simRef.current.dots.push({ t: i / 24, lane: 'top', speedOffset: 0.85 + Math.random() * 0.3 });
      }
      for (let i = 0; i < 16; i++) {
        simRef.current.dots.push({ t: i / 16, lane: 'bottom', speedOffset: 0.9 + Math.random() * 0.25 });
      }
      for (let i = 0; i < 12; i++) {
        simRef.current.dots.push({ t: i / 12, lane: 'ww', speedOffset: 0.8 + Math.random() * 0.3 });
      }
    }

    let animId = 0;

    const renderFrame = (ts: number) => {
      const s = simRef.current;
      const p = paramsRef.current;
      const dt = s.lastTs ? Math.min(0.05, (ts - s.lastTs) / 1000) : 0.016;
      s.lastTs = ts;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = 980;
      const H = 430;
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const speedFactor =
        p.lineState === 'RUNNING'
          ? p.pmSpeedMpm / 150
          : p.lineState === 'CHOKING_BREAK'
          ? 0.45
          : 0;

      if (speedFactor > 0) {
        s.rotorAngle += dt * 3.2 * speedFactor;
        s.cylAngle += dt * 2.1 * speedFactor;
        s.yankeeAngle += dt * 1.15 * speedFactor;
        s.reelAngle += dt * 2.4 * speedFactor;
        s.feltPhase = (s.feltPhase + dt * 76 * speedFactor) % 24;
        s.vibPhase = Math.sin(ts * 0.045) * 2.2;

        s.dots.forEach((d) => {
          const baseV = d.lane === 'bottom' ? 0.22 * (p.fanPumpFlow / 13) : 0.14;
          d.t = (d.t + dt * baseV * speedFactor * d.speedOffset) % 1;
        });

        if (p.lineState === 'RUNNING') {
          s.rollProgress += dt * 0.018 * speedFactor;
          s.kgAcc += dt * 4.4 * speedFactor;
          if (s.kgAcc >= 1) {
            const addKg = Math.floor(s.kgAcc);
            s.kgAcc -= addKg;
            setJumboKg((prev) => {
              const next = prev + addKg;
              if (next >= 280) {
                setRollCount((rc) => rc + 1);
                s.rollProgress = 0.14;
                return 24;
              }
              return next;
            });
            setShiftKg((prev) => Math.min(2600, prev + addKg));
          }
          if (s.rollProgress > 1) s.rollProgress = 0.15;
        }
      }

      // 1. Background engineering canvas
      ctx.fillStyle = '#09111E';
      ctx.fillRect(0, 0, W, H);

      // Subtle Blueprint Grid
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.26)';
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

      // Horizontal Zone Divider
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(10, 8, W - 20, 198);
      ctx.strokeStyle = '#1E3A5F';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(10, 8, W - 20, 198);

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(10, 214, W - 20, 208);
      ctx.strokeStyle = '#166534';
      ctx.strokeRect(10, 214, W - 20, 208);

      // Zone Titles
      ctx.font = 'bold 10px monospace';
      ctx.fillStyle = '#38BDF8';
      ctx.textAlign = 'left';
      ctx.fillText('ZONA A · STOCK PREPARATION LINE (CEN HUN ENTERPRISE, TAIWAN)', 22, 24);

      ctx.fillStyle = '#4ADE80';
      ctx.fillText('ZONA B · APPROACH SYSTEM (FAN PUMP 110kW / VORTEC / LAMORT) -> PM JSM 54X11320012 1/2 CYLINDER MOULD DOUBLE FELT', 22, 230);

      // ================================================================
      // TOP PIPING NETWORK (Zone A: Y ~ 105)
      // ================================================================
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(75, 110);
      ctx.lineTo(840, 110);
      // Drop pipe from M/C Chest (x=840) down to Stuff Box / Approach (x=840 -> y=278 -> left to Fan Pump)
      ctx.lineTo(840, 246);
      ctx.lineTo(75, 246);
      ctx.lineTo(75, 305);
      ctx.stroke();

      // Broke Line feed pipe into Mixing Chest
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(118, 178);
      ctx.lineTo(680, 178);
      ctx.lineTo(680, 130);
      ctx.stroke();

      // Animate top flow dots along Stock Prep main line
      ctx.fillStyle = '#BAE6FD';
      s.dots
        .filter((d) => d.lane === 'top')
        .forEach((d) => {
          const px = 75 + d.t * (840 - 75);
          ctx.beginPath();
          ctx.arc(px, 110, 2.5, 0, Math.PI * 2);
          ctx.fill();
        });

      // ================================================================
      // ZONE A UNITS (Nodes 1 .. 5)
      // ================================================================
      // 1. HYDRA PULPER (x=36..118, y=56..140) + BROKE PULPER 6ft (y=154..196)
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(38, 56, 80, 80, [4, 4, 14, 14]);
      ctx.fill();
      ctx.stroke();
      // Pulp swirl inside pulper
      ctx.fillStyle = '#0E7490';
      ctx.fillRect(42, 76, 72, 54);
      ctx.save();
      ctx.translate(78, 114);
      ctx.rotate(s.rotorAngle);
      ctx.strokeStyle = '#E0F2FE';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 8.5px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HYDRA PULPER', 78, 50);
      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(`C=${p.pulperConsistency.toFixed(1)}%`, 78, 69);

      // Pump PP-1/PP-2 icon
      ctx.fillStyle = '#0369A1';
      ctx.beginPath();
      ctx.arc(138, 110, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7DD3FC';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 7px monospace';
      ctx.fillText('PP1/2', 138, 113);

      // Broke Pulper (6 ft, 55 kW)
      ctx.fillStyle = '#451A03';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(42, 152, 72, 42, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDE68A';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('BROKE PULPER 6ft', 78, 168);
      ctx.font = '7px monospace';
      ctx.fillText('55kW · PP-1B', 78, 182);

      // 2. HDC CLEANER + FERROMAGNETIC + INCLINED THICKENER 900x3200
      // HDC Cyclone Cone
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#22D3EE';
      ctx.beginPath();
      ctx.moveTo(192, 58);
      ctx.lineTo(228, 58);
      ctx.lineTo(216, 134);
      ctx.lineTo(204, 134);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#CFFAFE';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('HDC + MAGNET', 210, 50);
      ctx.font = '7px monospace';
      ctx.fillText('2M³/m', 210, 74);

      // Inclined Thickener 900x3200 (60x16 Mesh)
      ctx.fillStyle = '#0F172A';
      ctx.strokeStyle = '#38BDF8';
      ctx.beginPath();
      ctx.roundRect(248, 66, 78, 66, 6);
      ctx.fill();
      ctx.stroke();
      // Inclined screen wire angle inside
      ctx.strokeStyle = '#F8FAFC';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(256, 120);
      ctx.lineTo(318, 76);
      ctx.stroke();
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('THICKENER', 287, 50);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#4ADE80';
      ctx.fillText('C=5.0%', 287, 62);

      // Pump PP-3
      ctx.fillStyle = '#0369A1';
      ctx.beginPath();
      ctx.arc(348, 110, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7DD3FC';
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 7px monospace';
      ctx.fillText('PP-3', 348, 113);

      // 3. DOUBLE DISC REFINER 18.5" (110 kW) + CRC-2
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = p.targetSr > 31 ? '#F97316' : '#A855F7';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(380, 66, 90, 72, 8);
      ctx.fill();
      ctx.stroke();
      // Twin Spinning Refining Discs
      ctx.save();
      ctx.translate(425, 104);
      ctx.rotate(s.rotorAngle * 1.4);
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E9D5FF';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 20, Math.sin(a) * 20);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = '#F3E8FF';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('DDR 18.5" (110kW)', 425, 50);
      ctx.fillStyle = p.targetSr > 31 ? '#FDBA74' : '#4ADE80';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(`${p.targetSr}°SR · ${p.telemetry.refinerKw}kW`, 425, 62);

      // 4. INTEGRATED SCREEN ID-10 (55 kW) & 2x VIBRATION SCREEN + DECKLE THICKENER
      const screenFault = p.lineState === 'CHOKING_BREAK';
      ctx.fillStyle = screenFault ? '#450A0A' : '#1E293B';
      ctx.strokeStyle = screenFault ? '#EF4444' : '#06B6D4';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(500, 62, 62, 74, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E0F2FE';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('SCREEN ID-10', 531, 50);
      ctx.font = '7px monospace';
      ctx.fillStyle = screenFault ? '#FCA5A5' : '#67E8F9';
      ctx.fillText(screenFault ? 'CHOKING!' : `ΔP ${p.telemetry.id10DeltaP}b`, 531, 60);
      ctx.fillStyle = '#CBD5E1';
      ctx.fillText('55kW 4P', 531, 100);

      // 2x Vibration Screen animated shake
      ctx.save();
      ctx.translate(0, screenFault ? 0 : s.vibPhase);
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.fillRect(572, 74, 54, 24);
      ctx.strokeRect(572, 74, 54, 24);
      ctx.fillRect(572, 104, 54, 24);
      ctx.strokeRect(572, 104, 54, 24);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 7px sans-serif';
      ctx.fillText('VIB SCR #1', 599, 89);
      ctx.fillText('VIB SCR #2', 599, 119);
      ctx.restore();

      // 5. MIXING CHEST + NBKP + M/C CHEST (CRC 3-4)
      ctx.fillStyle = '#0F2942';
      ctx.strokeStyle = '#38BDF8';
      ctx.beginPath();
      ctx.roundRect(654, 62, 74, 78, 8);
      ctx.fill();
      ctx.stroke();
      // Mixing agitator wave
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(658, 84, 66, 52);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('MIXING CHEST', 691, 50);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#BAE6FD';
      ctx.fillText('NBKP+Kimia', 691, 76);
      ctx.fillText('C = 3.0%', 691, 105);

      // M/C Chest + CRC 3-4
      ctx.fillStyle = '#0F2942';
      ctx.strokeStyle = '#22C55E';
      ctx.beginPath();
      ctx.roundRect(752, 62, 86, 78, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0369A1';
      ctx.fillRect(756, 84, 78, 52);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('M/C CHEST', 795, 50);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#86EFAC';
      ctx.fillText('CRC 3 & 4', 795, 76);
      ctx.fillText('PP-15 3.0%', 795, 105);

      // ================================================================
      // ZONE B UNITS (Approach System -> PM JSM Cylinder Mould Double Felt)
      // ================================================================
      // 6. STUFF BOX + FAN PUMP (110kW) + WHITE WATER PIT + VORTEC (7+2) + LAMORT H-1000
      // Stuff Box (x=36..98, y=268..318)
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.fillRect(36, 268, 60, 46);
      ctx.strokeRect(36, 268, 60, 46);
      ctx.fillStyle = '#E0F2FE';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('STUFF BOX', 66, 286);
      ctx.font = '7px monospace';
      ctx.fillText('LIC-1 · 3%', 66, 300);

      // Approach System subtle zone enclosure (Stuff Box -> Fan Pump -> Vortec -> Lamort H-1000)
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.32)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(26, 250, 326, 162);
      ctx.setLineDash([]);
      ctx.fillStyle = '#38BDF8';
      ctx.font = 'bold 7.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TAHAP 6 · APPROACH SYSTEM (SP-06)', 258, 405);

      // Wire / Seal / Save-All White Water Pit (x=36..165, y=350..392)
      ctx.fillStyle = '#083344';
      ctx.strokeStyle = '#06B6D4';
      ctx.fillRect(36, 350, 130, 42);
      ctx.strokeRect(36, 350, 130, 42);
      ctx.fillStyle = '#67E8F9';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('WIRE / SEAL / SAVE-ALL PIT', 101, 368);
      ctx.font = '7px monospace';
      ctx.fillText('White Water 0.03%', 101, 382);

      // Fan Pump Main Pipe connecting Fan Pump -> Vortec -> Lamort -> Vat JSM
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(96, 310);
      ctx.lineTo(132, 310);
      ctx.lineTo(352, 310);
      ctx.stroke();

      // White Water return pipe from PM JSM Vat/Press back left into Wire Pit
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(540, 394);
      ctx.lineTo(166, 394);
      ctx.stroke();
      ctx.setLineDash([]);

      // Fan Pump (110 kW, 13 M3/min, H=38M)
      ctx.save();
      ctx.translate(132, 310);
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E0F2FE';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.rotate(s.rotorAngle * 2.2);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(14, 0);
      ctx.moveTo(0, -14);
      ctx.lineTo(0, 14);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#E0F2FE';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('FAN PUMP', 132, 282);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#4ADE80';
      ctx.fillText(`${p.fanPumpFlow.toFixed(1)}M³/m`, 132, 340);

      // Vortec Cleaners (4-107 x 7+2 pcs)
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#38BDF8';
      ctx.fillRect(184, 266, 72, 66);
      ctx.strokeRect(184, 266, 72, 66);
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = '#0284C7';
        ctx.beginPath();
        ctx.moveTo(192 + c * 16, 274);
        ctx.lineTo(203 + c * 16, 274);
        ctx.lineTo(199 + c * 16, 318);
        ctx.lineTo(196 + c * 16, 318);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('VORTEC 4-107', 220, 258);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#7DD3FC';
      ctx.fillText('7+2 PCS', 220, 344);

      // Lamort Screen H-1000 (37 kW 6P)
      ctx.fillStyle = '#1E293B';
      ctx.strokeStyle = '#10B981';
      ctx.beginPath();
      ctx.roundRect(278, 268, 66, 62, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ECFDF5';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('LAMORT H-1000', 311, 258);
      ctx.font = '7px monospace';
      ctx.fillStyle = '#4ADE80';
      ctx.fillText('37kW 6P', 311, 302);
      ctx.fillText(`Vat ${p.telemetry.vatConsistency}%`, 311, 344);

      // Animated dots along bottom Approach pipe
      ctx.fillStyle = '#FFFFFF';
      s.dots
        .filter((d) => d.lane === 'bottom')
        .forEach((d) => {
          const px = 96 + d.t * (360 - 96);
          ctx.beginPath();
          ctx.arc(px, 310, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });

      // ================================================================
      // 7. PM JSM TYPE 54X11320012 1/2 (CYLINDER MOULD DOUBLE FELT -> POPE REEL)
      // ================================================================
      // Industrial green frames
      ctx.fillStyle = '#166534';
      ctx.fillRect(365, 340, 560, 62);
      ctx.strokeStyle = '#4ADE80';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(365, 340, 560, 62);
      ctx.fillStyle = '#DCFCE7';
      ctx.font = 'bold 7.5px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TAHAP 7 · PM JSM 54X11320012 (PM-07)', 820, 392);

      // Vat & Cylinder Mould
      ctx.fillStyle = '#0E7490';
      ctx.beginPath();
      ctx.roundRect(380, 314, 110, 66, [3, 3, 14, 14]);
      ctx.fill();
      ctx.strokeStyle = '#22D3EE';
      ctx.stroke();

      const cylX = 445;
      const cylY = 330;
      const cylR = 34;
      ctx.save();
      ctx.translate(cylX, cylY);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.arc(0, 0, cylR, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(s.cylAngle);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (cylR - 2), Math.sin(a) * (cylR - 2));
        ctx.stroke();
      }
      ctx.strokeStyle = '#E2E8F0';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(0, 0, cylR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Couch Roll + Top Felt Rolls (FELT ATAS - Cream)
      const topFeltPath: [number, number][] = [
        [434, 286],
        [445, 272],
        [520, 248],
        [595, 248],
        [638, 304],
        [670, 314],
        [656, 330],
        [626, 316],
        [445, 296],
      ];
      ctx.strokeStyle = '#E7E5E4';
      ctx.lineWidth = 4.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      topFeltPath.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = '#78716C';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 9]);
      ctx.lineDashOffset = -s.feltPhase;
      ctx.stroke();
      ctx.setLineDash([]);

      // Bottom Felt Loop (FELT BAWAH - Cool Blue)
      const botFeltPath: [number, number][] = [
        [575, 320],
        [626, 318],
        [640, 332],
        [626, 344],
        [572, 376],
        [520, 376],
        [512, 366],
      ];
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      botFeltPath.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 9]);
      ctx.lineDashOffset = s.feltPhase;
      ctx.stroke();
      ctx.setLineDash([]);

      // Press Rolls & Couch Roll
      [
        { x: 445, y: 286, r: 10 },
        { x: 626, y: 306, r: 11 },
        { x: 626, y: 331, r: 12 },
        { x: 664, y: 320, r: 10 },
      ].forEach((rl) => {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(rl.x, rl.y, rl.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F8FAFC';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      ctx.fillStyle = '#F5F5F4';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('FELT ATAS', 555, 241);
      ctx.fillStyle = '#93C5FD';
      ctx.fillText('FELT BAWAH', 552, 389);

      // Wet Tissue Sheet through Double Felt into Yankee
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(445, 296);
      ctx.lineTo(626, 318);
      ctx.lineTo(672, 319);
      ctx.stroke();

      // Yankee Dryer (x=734, y=298, R=56)
      const yx = 734;
      const yy = 298;
      const yr = 54;
      // Canopy Exhaust Hood
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.roundRect(682, 232, 104, 34, 6);
      ctx.fill();

      ctx.save();
      ctx.translate(yx, yy);
      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.arc(0, 0, yr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.rotate(s.yankeeAngle);
      ctx.strokeStyle = 'rgba(30,41,59,0.35)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (yr - 6), Math.sin(a) * (yr - 6));
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = '#EA580C';
      ctx.beginPath();
      ctx.arc(yx, yy, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 7.5px sans-serif';
      ctx.fillText('YANKEE', yx, yy - 16);

      // Creping Doctor Blade & Jumbo Roll at Pope Reel
      const docX = yx + yr - 4;
      const docY = yy + 22;
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(docX, docY);
      ctx.lineTo(docX + 16, docY + 10);
      ctx.stroke();

      const jumboX = 885;
      const jumboY = 308;
      const jumboR = 16 + s.rollProgress * 22;

      if (p.lineState === 'CHOKING_BREAK') {
        ctx.strokeStyle = '#FCA5A5';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(docX, docY);
        ctx.lineTo(docX + 8, 392);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 8.5px sans-serif';
        ctx.fillText('KERTAS PUTUS!', docX + 18, 392);
      } else {
        ctx.strokeStyle = '#FEF08A';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(docX, docY);
        ctx.lineTo(836, 300);
        ctx.lineTo(jumboX - jumboR * 0.7, jumboY + jumboR * 0.4);
        ctx.stroke();
      }

      // Pope Reel Drum + Winding Jumbo Roll
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(854, 326, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.stroke();

      ctx.save();
      ctx.translate(jumboX, jumboY);
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(0, 0, jumboR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#CA8A04';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.rotate(-s.reelAngle);
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#FEF9C3';
      ctx.font = 'bold 8px sans-serif';
      ctx.fillText('JUMBO ROLL', jumboX, 262);
      ctx.fillText(`${p.pmSpeedMpm} MPM`, jumboX, 360);

      // ================================================================
      // INTERACTIVE HOTSPOT MARKERS (1 .. 7)
      // ================================================================
      STOCK_PREP_FLOW_NODES.forEach((nd) => {
        const hx = nd.hotspot.x * W;
        const hy = nd.hotspot.y * H;
        const active = nd.id === p.selectedNodeId;

        if (active) {
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(hx, hy, 16 + Math.sin(ts * 0.008) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = active ? '#0284C7' : 'rgba(15, 23, 42, 0.92)';
        ctx.beginPath();
        ctx.arc(hx, hy, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = active ? '#FFFFFF' : '#64748B';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 9.5px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(nd.stepNo), hx, hy + 3.5);
      });

      ctx.restore();
      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (ny >= 0.49) {
      // Zona B: Left side is Approach System (SP-06), Right side is PM JSM Double Felt + Yankee + Reel (PM-07)
      setSelectedNodeId(nx < 0.365 ? 'node-approach' : 'node-jsm-pm');
      return;
    }

    // Zona A: Select closest Stock Prep node (#1..#5)
    let closest = STOCK_PREP_FLOW_NODES[0];
    let minDist = Infinity;
    for (const nd of STOCK_PREP_FLOW_NODES.slice(0, 5)) {
      const dist = Math.hypot(nd.hotspot.x - nx, nd.hotspot.y - ny);
      if (dist < minDist) {
        minDist = dist;
        closest = nd;
      }
    }
    if (minDist < 0.16) {
      setSelectedNodeId(closest.id);
    }
  };

  const stateDisplay = {
    RUNNING: {
      label: '● ALUR PRODUKSI BERJALAN',
      cls: 'bg-emerald-950 text-emerald-300 border-emerald-600/60',
    },
    PAUSED: {
      label: '❚❚ STANDBY / DIJEDA',
      cls: 'bg-slate-800 text-slate-300 border-slate-600',
    },
    CHOKING_BREAK: {
      label: '▲ SIMULASI GANGGUAN (ID-10 CHOKING / BREAK)',
      cls: 'bg-amber-950 text-amber-300 border-amber-500/70',
    },
    E_STOP: {
      label: '■ EMERGENCY STOP (LOTO AKTIF)',
      cls: 'bg-red-950 text-red-300 border-red-600/80',
    },
  }[lineState];

  return (
    <div className="space-y-4">
      {/* Control Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
            Animasi Alur Terintegrasi: Stock Preparation (Cen Hun) → PM JSM Type 54X11320012 1/2 (Cylinder Mould Double Felt)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Klik nomor stasiun (1–7) pada gambar animasi atau panel di bawah untuk memeriksa detail proses dari Hydra Pulper hingga Jumbo Roll Tisu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className={`px-2.5 py-1 rounded-md border text-xs font-bold font-mono whitespace-nowrap ${stateDisplay.cls}`}>
            {stateDisplay.label}
          </span>

          <button
            type="button"
            onClick={() => setLineState((prev) => (prev === 'RUNNING' ? 'PAUSED' : 'RUNNING'))}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors whitespace-nowrap shrink-0"
          >
            {lineState === 'RUNNING' ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Jeda Alur
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Jalankan Line
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              setLineState((prev) => (prev === 'CHOKING_BREAK' ? 'RUNNING' : 'CHOKING_BREAK'))
            }
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
              lineState === 'CHOKING_BREAK'
                ? 'bg-emerald-700 hover:bg-emerald-600 text-white border-emerald-500'
                : 'bg-amber-950/80 hover:bg-amber-900 text-amber-200 border-amber-600/60'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {lineState === 'CHOKING_BREAK' ? 'Purge & Normalkan' : 'Simulasi Choking / Break'}
          </button>

          <button
            type="button"
            onClick={() => setLineState((prev) => (prev === 'E_STOP' ? 'RUNNING' : 'E_STOP'))}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap shrink-0 ${
              lineState === 'E_STOP'
                ? 'bg-slate-700 hover:bg-slate-600 text-white border-slate-500'
                : 'bg-red-900/90 hover:bg-red-800 text-red-100 border-red-500'
            }`}
          >
            {lineState === 'E_STOP' ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" /> Reset LOTO
              </>
            ) : (
              <>
                <AlertOctagon className="w-3.5 h-3.5" /> Emergency Stop
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Canvas + Control Sliders */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
          <div className="relative w-full">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="w-full h-auto block cursor-pointer select-none"
              style={{ aspectRatio: '980 / 430' }}
              title="Klik nomor tahap (1–7) untuk melihat parameter lengkap"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-slate-800 bg-slate-900/90 divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            {STOCK_PREP_FLOW_NODES.map((nd) => {
              const active = nd.id === selectedNodeId;
              return (
                <button
                  key={nd.id}
                  type="button"
                  onClick={() => setSelectedNodeId(nd.id)}
                  className={`px-2 py-2 text-left transition-colors ${
                    active
                      ? 'bg-sky-950/80 text-sky-200 border-t-2 border-t-sky-400'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-sky-400">
                    {nd.code} · #{nd.stepNo}
                  </div>
                  <div className="text-[11px] font-semibold leading-tight truncate">
                    {nd.title.split('(')[0]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side Control Deck */}
        <div className="xl:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3.5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 border-b border-slate-800 pb-2">
              <Sliders className="w-4 h-4 text-sky-400" />
              <span>Kontrol Parameter Proses Tisu</span>
            </div>

            {/* Slider 1: Pulper Consistency */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-cyan-400" /> Konsistensi Pulper
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {pulperConsistency.toFixed(1)}% (ΔP ID-10: {telemetry.id10DeltaP}b)
                </span>
              </div>
              <input
                type="range"
                min={3.0}
                max={4.5}
                step={0.1}
                value={pulperConsistency}
                onChange={(e) => setPulperConsistency(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>3.0%</span>
                <span>Standar: 3.0–4.0%</span>
                <span>4.5%</span>
              </div>
            </div>

            {/* Slider 2: Refiner Load / Freeness */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-purple-400" /> Beban Refiner DDR 18.5"
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {targetSr} °SR ({telemetry.refinerKw} kW)
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={36}
                step={1}
                value={targetSr}
                onChange={(e) => setTargetSr(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>20 °SR</span>
                <span>Tisu Ideal: 24–30 °SR</span>
                <span>36 °SR</span>
              </div>
            </div>

            {/* Slider 3: Fan Pump Flow */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Waves className="w-3.5 h-3.5 text-sky-400" /> Debit Fan Pump (110 kW)
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {fanPumpFlow.toFixed(1)} M³/min (Vat {telemetry.vatConsistency}%)
                </span>
              </div>
              <input
                type="range"
                min={10.0}
                max={15.0}
                step={0.5}
                value={fanPumpFlow}
                onChange={(e) => setFanPumpFlow(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10 M³/m</span>
                <span>Blueprint: 13 M³/min</span>
                <span>15 M³/m</span>
              </div>
            </div>

            {/* Slider 4: PM JSM Speed */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-emerald-400" /> Kecepatan PM JSM Double Felt
                </span>
                <span className="font-mono font-bold text-white tabular-nums">
                  {pmSpeedMpm} MPM
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={185}
                step={5}
                value={pmSpeedMpm}
                onChange={(e) => setPmSpeedMpm(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>100 MPM</span>
                <span>Target Shift: 2.000 Kg</span>
                <span>185 MPM</span>
              </div>
            </div>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-800">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Output PM JSM</div>
              <div className="text-sm font-bold font-mono text-emerald-400 tabular-nums">
                {telemetry.kgPerHour} Kg/jam
              </div>
              <div className="text-[10px] text-slate-500 font-mono tabular-nums">
                Proyeksi: {telemetry.projectedShiftKg.toLocaleString('id-ID')} Kg/shift
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Kualitas Serat & Vat</div>
              <div
                className={`text-xs font-bold font-mono tabular-nums mt-0.5 flex items-center gap-1 ${
                  telemetry.tissueQuality === 'OPTIMAL TISU' ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {telemetry.tissueQuality === 'OPTIMAL TISU' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{telemetry.tissueQuality}</span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                {telemetry.vatStatus}
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Jumbo Roll (#{rollCount})</div>
              <div className="text-sm font-bold font-mono text-amber-300 tabular-nums">
                {jumboKg} / 280 Kg
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${Math.min(100, Math.round((jumboKg / 280) * 100))}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
              <div className="text-[10px] text-slate-400">Akumulasi Shift</div>
              <div className="text-sm font-bold font-mono text-sky-400 tabular-nums">
                {shiftKg.toLocaleString('id-ID')} Kg
              </div>
              <div className="text-[10px] text-slate-500 font-mono">
                Target: 2.000 Kg / Shift
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Station Inspector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <div className="text-xs font-mono text-sky-400 font-bold">
              TAHAP {selectedNode.stepNo} · {selectedNode.code} · {selectedNode.zone}
            </div>
            <h4 className="text-base sm:text-lg font-bold text-white mt-0.5">
              {selectedNode.title}
            </h4>
          </div>
          <div className="text-xs text-slate-300 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-lg">
            Penanggung Jawab: <strong className="text-emerald-300">{selectedNode.picRole}</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3">
          <div className="lg:col-span-7 space-y-3 text-xs text-slate-300 leading-relaxed">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="text-slate-400">Masukan:</span>
              <span className="font-semibold text-sky-300">{selectedNode.feedFrom}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-400">Keluaran:</span>
              <span className="font-semibold text-emerald-300">{selectedNode.dischargeTo}</span>
            </div>
            <div>
              <span className="font-bold text-slate-100">Fungsi Utama: </span>
              {selectedNode.functionSummary}
            </div>
            <div>
              <span className="font-bold text-slate-100">Prinsip Kerja & Kontrol Tisu: </span>
              {selectedNode.workingPrinciple}
            </div>
            <div className="bg-amber-950/40 border border-amber-700/50 rounded-lg p-3 flex items-start gap-2.5 text-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Peringatan K3 & Keselamatan: </span>
                {selectedNode.safetyWarning}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
              <div className="text-xs font-bold text-slate-200 mb-2 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-sky-400" />
                Parameter Standar Blueprint & Proses Tisu
              </div>
              <div className="divide-y divide-slate-800/80 text-xs">
                {selectedNode.standardParams.map((sp, idx) => (
                  <div key={idx} className="py-1.5 flex items-center justify-between gap-2">
                    <span className="text-slate-400">{sp.label}</span>
                    <span className="font-mono font-bold text-sky-300 tabular-nums text-right">
                      {sp.value}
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
                {selectedNode.operatorChecks.map((ck, idx) => (
                  <li key={idx}>{ck}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
