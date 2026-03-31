import React, { useState, useEffect, useRef } from 'react';
import { 
  Calculator, 
  Trash2, 
  Printer, 
  ChevronRight, 
  Info,
  Layers,
  Eye,
  Maximize2,
  Minus,
  Plus,
  Percent,
  Receipt,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OptiCalcProps {
  isDarkMode: boolean;
}

export const OptiCalc: React.FC<OptiCalcProps> = ({ isDarkMode }) => {
  // Calculator State
  const [displayStr, setDisplayStr] = useState('');
  const [isMultilineDisplay, setIsMultilineDisplay] = useState(false);
  const [summaryText, setSummaryText] = useState('');
  
  // Decentration State
  const [frameA, setFrameA] = useState('');
  const [bridge, setBridge] = useState('');
  const [decPatientPd, setDecPatientPd] = useState('');
  
  // MBS State
  const [ed, setEd] = useState('');
  const [framePd, setFramePd] = useState('');
  const [patientPd, setPatientPd] = useState('');
  
  // Thickness State
  const [index, setIndex] = useState('1.59');
  const [frameType, setFrameType] = useState('2.5');
  const [power, setPower] = useState('');
  const [diameter, setDiameter] = useState('');
  const [decentration, setDecentration] = useState('0');
  const [minThick, setMinThick] = useState('1.5');
  
  // Receipt State
  const [receiptItems, setReceiptItems] = useState<string[]>(['--- Session Started ---']);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const addReceiptItem = (item: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setReceiptItems(prev => [...prev, `[${timestamp}] ${item}`]);
  };

  const append = (char: string) => {
    if (isMultilineDisplay) {
      setDisplayStr(char);
      setIsMultilineDisplay(false);
      setSummaryText('');
    } else {
      setDisplayStr(prev => prev + char);
    }
  };

  const clearDisplay = () => {
    setDisplayStr('');
    setSummaryText('');
    setIsMultilineDisplay(false);
  };

  const calculate = () => {
    try {
      // Basic sanitization for eval
      const sanitized = displayStr.replace(/[^-+*/.0-9()]/g, '');
      const result = eval(sanitized);
      addReceiptItem(`${displayStr} = ${result}`);
      setDisplayStr(result.toString());
      setIsMultilineDisplay(false);
    } catch (error) {
      setDisplayStr('Error');
      setIsMultilineDisplay(false);
    }
  };

  const applyRetail = (multiplier: number, label: string) => {
    try {
      const sanitized = displayStr.replace(/[^-+*/.0-9()]/g, '');
      const currentVal = parseFloat(eval(sanitized));
      if (isNaN(currentVal)) return;

      const newTotal = (currentVal * multiplier).toFixed(2);
      const difference = (Math.abs(currentVal - parseFloat(newTotal))).toFixed(2);
      const summary = `Before: $${currentVal}\n${label}: $${difference}\nTotal: $${newTotal}`;

      addReceiptItem(`${currentVal} ${label} = ${newTotal}`);
      setDisplayStr(newTotal.toString());
      setSummaryText(summary);
      setIsMultilineDisplay(true);
    } catch (error) {
      setDisplayStr('Error');
    }
  };

  const calcDecentration = () => {
    const a = parseFloat(frameA);
    const b = parseFloat(bridge);
    const pd = parseFloat(decPatientPd);

    if (isNaN(a) || isNaN(b) || isNaN(pd)) return;

    const fPd = a + b;
    const decPerEye = (fPd - pd) / 2;

    addReceiptItem(`Decentration: (A:${a} + DBL:${b} - PD:${pd}) / 2 = ${decPerEye.toFixed(2)}mm`);
    
    setDecentration(Math.abs(decPerEye).toFixed(2));
    setFramePd(fPd.toFixed(1));
    setPatientPd(pd.toFixed(1));
  };

  const calcMBS = () => {
    const e = parseFloat(ed);
    const fPd = parseFloat(framePd);
    const pPd = parseFloat(patientPd);

    if (isNaN(e) || isNaN(fPd) || isNaN(pPd)) return;

    const mbs = e + (fPd - pPd) + 2;
    addReceiptItem(`MBS Calc: ED(${e}) + F.PD(${fPd}) - P.PD(${pPd}) + 2 = ${mbs.toFixed(1)}mm`);
  };

  const drawVisualizer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const n = parseFloat(index);
    const p = parseFloat(power);
    const d = parseFloat(diameter);
    const dec = parseFloat(decentration) || 0;
    const mt = parseFloat(minThick);
    const ftRaw = parseFloat(frameType);

    if (isNaN(p) || isNaN(d) || isNaN(mt)) return;

    const r = (d / 2) + Math.abs(dec);
    const sag = (Math.pow(r, 2) * Math.abs(p)) / (2000 * (n - 1));
    const finalThickness = sag + mt;
    const isPlus = p > 0;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isDrill = ftRaw === 0;
    const frameThickMm = (ftRaw === 1.21) ? 1.2 : ftRaw;

    // Colors
    const faceColor = isDarkMode ? '#1aff80' : '#555555';
    const lensColor = isDarkMode ? 'rgba(26, 255, 128, 0.15)' : 'rgba(0, 150, 255, 0.4)';
    const lensOutline = isDarkMode ? '#1aff80' : '#0066cc';
    const templeColor = isDarkMode ? '#1aff80' : '#444444';

    if (isDarkMode) {
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#1aff80';
    } else {
      ctx.shadowBlur = 0;
    }

    // Face Outline
    ctx.beginPath();
    ctx.moveTo(220, 20);
    ctx.bezierCurveTo(230, 50, 220, 80, 200, 100);
    ctx.bezierCurveTo(220, 120, 240, 140, 240, 160);
    ctx.bezierCurveTo(220, 170, 210, 175, 210, 180);
    ctx.bezierCurveTo(220, 185, 225, 190, 215, 195);
    ctx.bezierCurveTo(210, 198, 205, 200, 210, 205);
    ctx.bezierCurveTo(220, 215, 225, 220, 220, 230);
    ctx.bezierCurveTo(210, 250, 180, 260, 150, 280);
    ctx.strokeStyle = faceColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Eye
    ctx.beginPath();
    ctx.ellipse(170, 105, 12, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(175, 105, 3, 0, Math.PI * 2);
    ctx.fillStyle = faceColor;
    ctx.fill();

    const scale = 5;
    const lensThickPx = finalThickness * scale;
    const frontX = 225;
    const topY = 75;
    const lensHeight = 90;
    const backX = frontX - lensThickPx;

    // Lens Cross-Section
    ctx.fillStyle = lensColor;
    ctx.strokeStyle = lensOutline;
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(frontX, topY);
    ctx.quadraticCurveTo(frontX + 3, topY + lensHeight / 2, frontX, topY + lensHeight);
    ctx.lineTo(backX, topY + lensHeight);
    ctx.quadraticCurveTo(backX - (isPlus ? 8 : 4), topY + lensHeight / 2, backX, topY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Frame Details
    if (isDrill) {
      ctx.fillStyle = isDarkMode ? lensOutline : '#888888';
      ctx.fillRect(frontX - lensThickPx - 2, topY + 20, lensThickPx + 4, 6);
      ctx.fillStyle = isDarkMode ? 'white' : 'black';
      ctx.beginPath(); ctx.arc(frontX + 2, topY + 23, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(backX - 2, topY + 23, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = templeColor;
      ctx.fillRect(50, topY + 20, backX - 50, 4);
    } else {
      ctx.fillStyle = isDarkMode ? '#1aff80' : '#222222';
      ctx.fillRect(frontX - 4, topY - 5, 8, lensHeight + 10);
      ctx.fillRect(50, topY + 20, frontX - 50, 4);
    }
  };

  useEffect(() => {
    drawVisualizer();
  }, [index, frameType, power, diameter, decentration, minThick, isDarkMode]);

  const clearSession = () => {
    setReceiptItems(['--- Session Started ---']);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#1C1917]">
      <div className="p-6 border-b border-gray-200 dark:border-[#292524] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calculator className="text-black dark:text-[#F5F5F4]" size={20} />
          <h2 className="text-lg font-bold uppercase tracking-tight">OptiCalc</h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrint}
            className="p-2 hover:bg-gray-100 dark:hover:bg-[#292524] rounded-full transition-colors"
            title="Print Session"
          >
            <Printer size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Calculator Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-4 bg-black dark:bg-[#F5F5F4] rounded-full" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Retail Calculator</h3>
          </div>
          
          <div className="bg-gray-100 dark:bg-[#292524] rounded-2xl p-4 space-y-2">
            <div className="h-20 flex flex-col justify-end items-end text-right">
              {summaryText && (
                <div className="text-[10px] font-mono text-gray-500 dark:text-[#A8A29E] whitespace-pre-line leading-tight mb-1">
                  {summaryText}
                </div>
              )}
              <div className="text-2xl font-mono font-bold tracking-tighter">
                {isMultilineDisplay ? displayStr : (displayStr || '0')}
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              <button onClick={() => applyRetail(1.06, '+6% Tax')} className="p-3 bg-white dark:bg-[#1C1917] rounded-xl text-[10px] font-bold hover:scale-105 transition-transform">+6% TAX</button>
              <button onClick={() => applyRetail(0.90, '-10% Off')} className="p-3 bg-white dark:bg-[#1C1917] rounded-xl text-[10px] font-bold hover:scale-105 transition-transform">-10% OFF</button>
              <button onClick={() => applyRetail(0.80, '-20% Off')} className="p-3 bg-white dark:bg-[#1C1917] rounded-xl text-[10px] font-bold hover:scale-105 transition-transform">-20% OFF</button>
              <button onClick={clearDisplay} className="p-3 bg-red-500/10 text-red-500 rounded-xl text-xs font-bold hover:scale-105 transition-transform">C</button>
              
              {[7, 8, 9, '/'].map(k => (
                <button key={k} onClick={() => append(k.toString())} className="p-4 bg-white dark:bg-[#1C1917] rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-[#3F3F46] transition-colors">
                  {k === '/' ? '÷' : k}
                </button>
              ))}
              {[4, 5, 6, '*'].map(k => (
                <button key={k} onClick={() => append(k.toString())} className="p-4 bg-white dark:bg-[#1C1917] rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-[#3F3F46] transition-colors">
                  {k === '*' ? '×' : k}
                </button>
              ))}
              {[1, 2, 3, '-'].map(k => (
                <button key={k} onClick={() => append(k.toString())} className="p-4 bg-white dark:bg-[#1C1917] rounded-xl text-sm font-bold hover:bg-gray-50 dark:hover:bg-[#3F3F46] transition-colors">
                  {k}
                </button>
              ))}
              {[0, '.', '=', '+'].map(k => (
                <button 
                  key={k} 
                  onClick={() => k === '=' ? calculate() : append(k.toString())} 
                  className={`p-4 rounded-xl text-sm font-bold transition-all ${k === '=' ? 'bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917] col-span-1' : 'bg-white dark:bg-[#1C1917] hover:bg-gray-50 dark:hover:bg-[#3F3F46]'}`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Optician Tools */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1 h-4 bg-black dark:bg-[#F5F5F4] rounded-full" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Optician Formulas</h3>
          </div>

          {/* Decentration */}
          <div className="rainbow-border rounded-2xl p-[1px]">
            <div className="bg-white dark:bg-[#1C1917] rounded-2xl p-5 space-y-4">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <Maximize2 size={16} /> Decentration (Per Eye)
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Frame A (mm)</label>
                  <input type="number" value={frameA} onChange={e => setFrameA(e.target.value)} className="w-full bg-gray-100 dark:bg-[#292524] border-none rounded-lg p-2 text-sm outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Bridge (mm)</label>
                  <input type="number" value={bridge} onChange={e => setBridge(e.target.value)} className="w-full bg-gray-100 dark:bg-[#292524] border-none rounded-lg p-2 text-sm outline-none" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Patient PD (mm)</label>
                  <input type="number" value={decPatientPd} onChange={e => setDecPatientPd(e.target.value)} className="w-full bg-gray-100 dark:bg-[#292524] border-none rounded-lg p-2 text-sm outline-none" />
                </div>
              </div>
              <button onClick={calcDecentration} className="w-full py-2 bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917] rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">Calculate</button>
            </div>
          </div>

          {/* MBS */}
          <div className="bg-gray-50 dark:bg-[#292524] rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <Layers size={16} /> Minimum Blank Size
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">ED (mm)</label>
                <input type="number" value={ed} onChange={e => setEd(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-sm outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Frame PD</label>
                <input type="number" value={framePd} onChange={e => setFramePd(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-sm outline-none" />
              </div>
              <div className="space-y-1 col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Patient PD</label>
                <input type="number" value={patientPd} onChange={e => setPatientPd(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-sm outline-none" />
              </div>
            </div>
            <button onClick={calcMBS} className="w-full py-2 bg-black dark:bg-[#F5F5F4] text-white dark:text-[#1C1917] rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">Calculate MBS</button>
          </div>

          {/* Thickness Visualizer */}
          <div className="bg-gray-50 dark:bg-[#292524] rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <Eye size={16} /> Lens Thickness & Profile
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Index</label>
                <select value={index} onChange={e => setIndex(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-xs outline-none">
                  <option value="1.50">CR-39 (1.50)</option>
                  <option value="1.53">Trivex (1.53)</option>
                  <option value="1.59">Poly (1.59)</option>
                  <option value="1.67">Hi-Index (1.67)</option>
                  <option value="1.74">Hi-Index (1.74)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Frame</label>
                <select value={frameType} onChange={e => setFrameType(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-xs outline-none">
                  <option value="2.5">Plastic (2.5mm)</option>
                  <option value="1.2">Metal (1.2mm)</option>
                  <option value="1.21">Semi-Rimless</option>
                  <option value="0">Drill-Mount</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Sphere Power</label>
                <input type="number" step="0.25" value={power} onChange={e => setPower(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-sm outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Diameter (mm)</label>
                <input type="number" value={diameter} onChange={e => setDiameter(e.target.value)} className="w-full bg-white dark:bg-[#1C1917] border-none rounded-lg p-2 text-sm outline-none" />
              </div>
            </div>
            
            <div className="flex justify-center py-4 bg-white dark:bg-[#1C1917] rounded-xl border border-gray-100 dark:border-[#3F3F46]">
              <canvas ref={canvasRef} width={400} height={300} className="max-w-full h-auto" />
            </div>
          </div>
        </section>

        {/* Session Receipt */}
        <section className="space-y-4 pb-12">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-1 h-4 bg-black dark:bg-[#F5F5F4] rounded-full" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Session Receipt</h3>
            </div>
            <button onClick={clearSession} className="text-gray-400 hover:text-red-500 transition-colors">
              <RotateCcw size={14} />
            </button>
          </div>
          
          <div className="bg-[#FFFBD1] dark:bg-[#292524] p-6 rounded-xl border border-dashed border-gray-300 dark:border-[#3F3F46] font-mono text-[10px] space-y-1 min-h-[200px]">
            {receiptItems.map((item, idx) => (
              <div key={idx} className="text-black dark:text-[#F5F5F4]">{item}</div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
