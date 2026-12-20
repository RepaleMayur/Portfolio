import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  Activity, 
  CheckCircle2, 
  Volume2, 
  FileText, 
  ShoppingCart, 
  Database,
  Radio
} from 'lucide-react';

interface ProjectCoverVisualProps {
  projectId: string;
  projectNumber: string;
  projectTitle: string;
}

export const ProjectCoverVisual: React.FC<ProjectCoverVisualProps> = ({
  projectId,
  projectNumber,
  projectTitle
}) => {
  const normalizedId = projectId === 'email-pdf-parser' ? 'email-pdf-automation' : projectId;

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#0B0D13] flex flex-col justify-between font-mono select-none">
      {/* Background Architectural Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.06) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.06) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Render Project Specific High-Craft Console */}
      {renderConsole(normalizedId, projectNumber, projectTitle)}
    </div>
  );
};

function renderConsole(id: string, number: string, title: string) {
  switch (id) {
    case 'rrims':
      return <RRIMSConsole number={number} title={title} />;
    case 'ai-voice-assistant':
      return <AIVoiceConsole number={number} title={title} />;
    case 'email-pdf-automation':
      return <EmailPDFConsole number={number} title={title} />;
    case 'mulika-store':
      return <MulikaStoreConsole number={number} title={title} />;
    case 'highness-platform':
      return <HighnessConsole number={number} title={title} />;
    case 'stone-ridge-wellness':
      return <StoneRidgeConsole number={number} title={title} />;
    case 'mipl-store-locator':
      return <MIPLConsole number={number} title={title} />;
    case 'au-skincare':
      return <AUSkincareConsole number={number} title={title} />;
    case 'pdf-security-redactor':
      return <PDFSecurityConsole number={number} title={title} />;
    case 'pdf-merger-splitter':
      return <PDFSplitterConsole number={number} title={title} />;
    case 'scorecard-dashboard':
      return <ScorecardConsole number={number} title={title} />;
    case 'ecommerce-store-engine':
      return <EcommerceStoreConsole number={number} title={title} />;
    case 'weather-dashboard':
      return <WeatherConsole number={number} title={title} />;
    case 'siddhivinayak-builders':
      return <SiddhivinayakConsole number={number} title={title} />;
    case 'the-highness':
      return <TheHighnessConsole number={number} title={title} />;
    case 'infini-jagtap-city':
      return <InfiniJagtapConsole number={number} title={title} />;
    default:
      return <GenericConsole number={number} title={title} />;
  }
}

// =========================================================================
// 01 / RRIMS — INTERVIEW RECRUITMENT & SPEECH ORCHESTRATOR CONSOLE
// =========================================================================
const RRIMSConsole: React.FC<{ number: string; title: string }> = ({ number }) => {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseIdx(p => (p + 1) % 16);
    }, 150);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 relative z-10 text-white/90">
      {/* Titlebar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
          </div>
          <span className="text-white/30 text-xs ml-1">/</span>
          <span className="text-[10px] sm:text-xs text-white/70 font-bold uppercase tracking-wider">
            hrms.realtoerp.com/v1/interview-stream
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold tracking-widest">
            LIVE // 48MS
          </span>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-auto py-2">
        {/* Left: Audio Spectrum Spectrogram (5 cols) */}
        <div className="md:col-span-5 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1.5 mb-2">
            <span className="flex items-center gap-1.5">
              <Volume2 className="w-3 h-3 text-purple-400" />
              <span>FFMPEG DUAL PCM-16</span>
            </span>
            <span className="text-purple-300">128 KBPS</span>
          </div>

          {/* Equalizer Frequency Bars */}
          <div className="flex items-end justify-between h-16 gap-1 px-1 my-1">
            {[45, 78, 62, 90, 85, 40, 95, 70, 55, 88, 60, 75, 92, 50, 80, 65].map((h, i) => {
              const active = Math.abs(pulseIdx - i) <= 2;
              const barHeight = active ? Math.min(100, h * 1.2) : h * 0.55;
              return (
                <div key={i} className="flex-1 bg-white/10 rounded-t-sm h-full flex items-end">
                  <div 
                    className="w-full rounded-t-sm transition-all duration-150"
                    style={{
                      height: `${barHeight}%`,
                      backgroundColor: active ? '#a855f7' : 'rgba(255, 255, 255, 0.25)'
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[8px] text-white/40 pt-1 border-t border-white/5">
            <span>VAD: SPEECH DETECTED</span>
            <span>NOISE: -28dB</span>
          </div>
        </div>

        {/* Right: Groq LLaMA 3 Scoring & Evaluation Feed (7 cols) */}
        <div className="md:col-span-7 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1.5">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-emerald-400" />
              <span>GROQ LLAMA-3 70B // SCORING ENGINE</span>
            </span>
            <span className="text-emerald-400 font-bold">PASS 94/100</span>
          </div>

          {/* Live Terminal Lines */}
          <div className="space-y-1 text-[9px] sm:text-[10px] text-white/70 font-mono">
            <div className="flex items-center gap-1 text-white/40">
              <span>[00:14.2]</span>
              <span className="text-white/80">Ingesting candidate audio segment (2.4s)</span>
            </div>
            <div className="flex items-center gap-1 text-white/40">
              <span>[00:15.8]</span>
              <span className="text-purple-300">Whisper V3: "Architecting async FastAPI worker queue..."</span>
            </div>
            <div className="flex items-center gap-1 text-white/40">
              <span>[00:17.1]</span>
              <span className="text-emerald-400">LLaMA Eval: Algorithmic complexity verified. Score 94.</span>
            </div>
          </div>

          {/* Progress / Status Bar */}
          <div className="pt-1.5 border-t border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[9px] text-white/80 uppercase font-semibold">
                VERDICT: RECOMMENDED FOR TECHNICAL PANEL
              </span>
            </div>
            <span className="text-[9px] text-purple-400 font-mono">POSTGRES COMMITTED</span>
          </div>
        </div>
      </div>

      {/* Footer Breadcrumbs */}
      <div className="flex items-center justify-between text-[9px] text-white/40 border-t border-white/10 pt-2">
        <span className="text-purple-400 font-bold">{number} // CANDIDATE INGESTION → WHISPER ASR → GROQ EVAL → POSTGRESQL</span>
        <span className="hidden sm:inline">2,400 CONCURRENT SESSIONS</span>
      </div>
    </div>
  );
};

// =========================================================================
// 02 / AI VOICE ASSISTANT — LOW-LATENCY SPEECH & SYNTHESIS CONSOLE
// =========================================================================
const AIVoiceConsole: React.FC<{ number: string; title: string }> = ({ number }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 relative z-10 text-white/90">
      {/* Titlebar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
          </div>
          <span className="text-white/30 text-xs ml-1">/</span>
          <span className="text-[10px] sm:text-xs text-white/70 font-bold uppercase tracking-wider">
            ai-voice.pipeline/v2/stream-synthesizer
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span className="text-[9px] sm:text-[10px] text-cyan-400 font-bold tracking-widest">
            SUB-500MS PIPELINE
          </span>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-auto py-2">
        {/* Left: Waveform Circular Pulse Radar (5 cols) */}
        <div className="md:col-span-5 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-28 h-28 rounded-full border border-cyan-500/20 animate-ping" style={{ animationDuration: '3s' }} />
            <div className="w-20 h-20 rounded-full border border-cyan-500/40" />
            <div className="w-12 h-12 rounded-full border border-cyan-400 bg-cyan-950/40" />
          </div>
          <div className="relative z-10 text-center space-y-1">
            <Radio className="w-5 h-5 text-cyan-400 mx-auto" />
            <span className="text-[9px] text-white/60 block font-bold">24kHz MONO PCM</span>
            <span className="text-[8px] text-cyan-300 block">ZERO-BUFFER AUDIO STREAM</span>
          </div>
        </div>

        {/* Right: Whisper ASR to Edge-TTS Pipeline (7 cols) */}
        <div className="md:col-span-7 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1.5">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-cyan-400" />
              <span>REAL-TIME STREAM TELEMETRY</span>
            </span>
            <span className="text-cyan-400 font-bold">420MS END-TO-END</span>
          </div>

          <div className="space-y-1.5 text-[9px] sm:text-[10px]">
            <div className="p-2 rounded bg-white/[0.03] border border-white/5">
              <span className="text-cyan-400 text-[8px] block font-bold uppercase">1. WHISPER ASR (190ms)</span>
              <p className="text-white/80 italic mt-0.5">"Query cluster metrics on gateway node 04."</p>
            </div>
            <div className="p-2 rounded bg-white/[0.03] border border-white/5">
              <span className="text-purple-400 text-[8px] block font-bold uppercase">2. GROQ LLaMA 3 (130ms)</span>
              <p className="text-white/80 mt-0.5">"Gateway node 04 reports 1.2ms latency, 99.98% uptime."</p>
            </div>
          </div>

          <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[9px]">
            <span className="text-white/50">3. EDGE-TTS SYNTHESIS (100ms)</span>
            <span className="text-emerald-400 font-bold">AUDIO DISPATCHED</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[9px] text-white/40 border-t border-white/10 pt-2">
        <span className="text-cyan-400 font-bold">{number} // MIC INGEST → WHISPER V3 → GROQ INFERENCE → EDGE-TTS AUDIO</span>
        <span className="hidden sm:inline">STREAMING LOW-LATENCY AUDIO BUS</span>
      </div>
    </div>
  );
};

// =========================================================================
// 03 / EMAIL & PDF AUTOMATION — OCR SCANNING & EXTRACTION STATION
// =========================================================================
const EmailPDFConsole: React.FC<{ number: string; title: string }> = ({ number }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 relative z-10 text-white/90">
      {/* Titlebar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
          </div>
          <span className="text-white/30 text-xs ml-1">/</span>
          <span className="text-[10px] sm:text-xs text-white/70 font-bold uppercase tracking-wider">
            doc-parser.internal/ocr/extract-pipeline
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[9px] sm:text-[10px] text-emerald-400 font-bold tracking-widest">
            OCR 99.8% PRECISION
          </span>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-auto py-2">
        {/* Left: Scanned Document Simulation with Laser Scan Beam (5 cols) */}
        <div className="md:col-span-5 rounded-xl border border-white/10 bg-black/40 p-3 relative overflow-hidden flex flex-col justify-between h-44">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1">
            <span className="flex items-center gap-1.5">
              <FileText className="w-3 h-3 text-emerald-400" />
              <span>INVOICE_BUNDLE_882.PDF</span>
            </span>
            <span className="text-emerald-400">SCANNING</span>
          </div>

          {/* Document Lines & Bounding Box Overlays */}
          <div className="space-y-2 py-1 relative">
            {/* Animated Laser Scan Beam */}
            <div 
              className="absolute left-0 right-0 h-[2px] bg-emerald-400 shadow-[0_0_12px_#10b981] animate-bounce pointer-events-none"
              style={{ animationDuration: '2.4s' }}
            />

            <div className="flex items-center justify-between p-1 rounded bg-white/[0.04] border border-white/5 text-[9px]">
              <span className="text-white/40">VENDOR:</span>
              <span className="text-white/90 font-bold">ENTERPRISE CLOUD CORP</span>
            </div>
            <div className="flex items-center justify-between p-1 rounded bg-emerald-950/20 border border-emerald-500/40 text-[9px]">
              <span className="text-emerald-400">GSTIN / TAX:</span>
              <span className="text-emerald-300 font-bold">27AAACH7409R1ZZ</span>
            </div>
            <div className="flex items-center justify-between p-1 rounded bg-emerald-950/20 border border-emerald-500/40 text-[9px]">
              <span className="text-emerald-400">TOTAL AMOUNT:</span>
              <span className="text-emerald-300 font-bold">₹1,48,200.00</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] text-white/40 border-t border-white/5 pt-1">
            <span>OCR: TESSERACT 5.0</span>
            <span className="text-emerald-400 font-bold">PARSED IN 1.8s</span>
          </div>
        </div>

        {/* Right: Structured JSON Schema & DB Commit (7 cols) */}
        <div className="md:col-span-7 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1.5">
            <span className="flex items-center gap-1.5">
              <Database className="w-3 h-3 text-emerald-400" />
              <span>STRUCTURED RECORD & POSTGRESQL SYNC</span>
            </span>
            <span className="text-emerald-400 font-bold">200 COMMITTED</span>
          </div>

          {/* JSON Payload View */}
          <div className="p-2.5 rounded bg-black/60 border border-white/5 text-[9px] sm:text-[10px] font-mono text-white/80 space-y-0.5">
            <div className="text-white/40">{"{"}</div>
            <div className="pl-3"><span className="text-purple-300">"invoice_no"</span>: <span className="text-emerald-300">"INV-2024-8841"</span>,</div>
            <div className="pl-3"><span className="text-purple-300">"tax_verified"</span>: <span className="text-amber-300">true</span>,</div>
            <div className="pl-3"><span className="text-purple-300">"total_inr"</span>: <span className="text-emerald-300">148200.00</span>,</div>
            <div className="pl-3"><span className="text-purple-300">"tx_hash"</span>: <span className="text-white/60">"0x9f4a18e2bc771"</span></div>
            <div className="text-white/40">{"}"}</div>
          </div>

          <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[9px]">
            <span className="text-white/50">CUSTOM RULE ENGINE APPLIED</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>DATABASE WAL WRITTEN</span>
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[9px] text-white/40 border-t border-white/10 pt-2">
        <span className="text-emerald-400 font-bold">{number} // IMAP INBOX MONITOR → ATTACHMENT OCR → REGEX PARSER → SQL</span>
        <span className="hidden sm:inline">10,000+ INVOICES PROCESSED AUTOMATICALLY</span>
      </div>
    </div>
  );
};

// =========================================================================
// 04 / MULIKA STORE — E-COMMERCE TRANSACTION & CART ENGINE CONSOLE
// =========================================================================
const MulikaStoreConsole: React.FC<{ number: string; title: string }> = ({ number }) => {
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 relative z-10 text-white/90">
      {/* Titlebar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
          </div>
          <span className="text-white/30 text-xs ml-1">/</span>
          <span className="text-[10px] sm:text-xs text-white/70 font-bold uppercase tracking-wider">
            store.mulika.in/telemetry/checkout-funnel
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="text-[9px] sm:text-[10px] text-amber-400 font-bold tracking-widest">
            WOOCOMMERCE + RAZORPAY
          </span>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 my-auto py-2">
        {/* Left: 4-Step Checkout State Funnel (5 cols) */}
        <div className="md:col-span-5 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1">
            <span className="flex items-center gap-1.5">
              <ShoppingCart className="w-3 h-3 text-amber-400" />
              <span>CART & CHECKOUT FUNNEL</span>
            </span>
            <span className="text-amber-400">P99: 58MS</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between p-1.5 rounded bg-white/[0.03] border border-white/5 text-[9px]">
              <span className="text-white/50">1. DYNAMIC CATALOG</span>
              <span className="text-white font-bold">REACT SSR</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-white/[0.03] border border-white/5 text-[9px]">
              <span className="text-white/50">2. CART SESSION CACHE</span>
              <span className="text-amber-300 font-bold">REDIS IN-MEMORY</span>
            </div>
            <div className="flex items-center justify-between p-1.5 rounded bg-amber-950/20 border border-amber-500/40 text-[9px]">
              <span className="text-amber-400 font-bold">3. RAZORPAY WEBHOOK</span>
              <span className="text-amber-300 font-bold">TLS 1.3 SIGNED</span>
            </div>
          </div>

          <div className="text-[8px] text-white/40 pt-1 border-t border-white/5 flex justify-between">
            <span>CART DROP-OFF: -14%</span>
            <span>MOBILE CONVERSION: +28%</span>
          </div>
        </div>

        {/* Right: Live Order & Inventory Sync Stream (7 cols) */}
        <div className="md:col-span-7 rounded-xl border border-white/10 bg-black/40 p-3 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-[9px] text-white/50 border-b border-white/5 pb-1.5">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-amber-400" />
              <span>LIVE TRANSACTION TELEMETRY</span>
            </span>
            <span className="text-emerald-400 font-bold">200 OK</span>
          </div>

          <div className="space-y-1 text-[9px] sm:text-[10px] font-mono text-white/70">
            <div className="flex items-center gap-1.5 text-white/40">
              <span>[19:42:01]</span>
              <span className="text-emerald-400 font-bold">[200 OK]</span>
              <span className="text-white/90">Order #8921 captured · ₹4,299 · pay_Nq8812</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/40">
              <span>[19:42:02]</span>
              <span className="text-emerald-400 font-bold">[200 OK]</span>
              <span className="text-amber-300">Inventory decremented SKU-MUL-902 (Stock: 48)</span>
            </div>
            <div className="flex items-center gap-1.5 text-white/40">
              <span>[19:42:03]</span>
              <span className="text-purple-400 font-bold">[DISPATCH]</span>
              <span className="text-white/80">SMS confirmation triggered via SMS Gateway</span>
            </div>
          </div>

          <div className="pt-1.5 border-t border-white/5 flex items-center justify-between text-[9px]">
            <span className="text-white/50">MOBILE-FIRST OPTIMIZATION</span>
            <span className="text-emerald-400 font-bold">ZERO TRANSACTION DROPS</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[9px] text-white/40 border-t border-white/10 pt-2">
        <span className="text-amber-400 font-bold">{number} // REACT FRONTEND → CODEIGNITER REST → MYSQL → RAZORPAY</span>
        <span className="hidden sm:inline">HIGH-CONVERSION MOBILE STOREFRONT</span>
      </div>
    </div>
  );
};

// =========================================================================
// 05-13 CONSOLES FOR ALL REMAINING PROJECTS
// =========================================================================

const HighnessConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="highness.enterprise/admin/inventory"
    badge="ADMIN MANAGEMENT DASHBOARD"
    accentColor="#3b82f6"
    lines={[
      "[INIT] Enterprise Administrative Dashboard loaded in 42ms",
      "[INVENTORY] 1,420 SKU catalog synchronized with supplier ERP",
      "[CRM] Client inquiry dispatched to sales queue with role-based ACL"
    ]}
    statLabel="ADMIN CONCURRENCY"
    statVal="500+ DAILY USERS"
  />
);

const StoneRidgeConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="stoneridge.wellness/booking/dispatch"
    badge="ONLINE APPOINTMENT ENGINE"
    accentColor="#14b8a6"
    lines={[
      "[SCHEDULE] Real-time calendar availability matrix queried",
      "[BOOKING] Appointment confirmed for client session ID: SR-9410",
      "[ALERT] Automated SMS & Email calendar invitation sent"
    ]}
    statLabel="BOOKING LATENCY"
    statVal="<80MS RESERVATION"
  />
);

const MIPLConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="wordpress.org/plugins/mipl-store-locator"
    badge="WORDPRESS PLUGIN & MAPS API"
    accentColor="#ef4444"
    lines={[
      "[GEOCODE] User coordinates resolved via HTML5 Geolocation",
      "[HAVERSINE] Mathematical distance calculation executed across 250+ stores",
      "[UI] Map pin bounds fitted with radius filtering in 12ms"
    ]}
    statLabel="PLUGIN DOWNLOADS"
    statVal="OFFICIAL WP REPO"
  />
);

const AUSkincareConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="auskincare.co.in/performance/audit"
    badge="CORE WEB VITALS & SEO"
    accentColor="#eab308"
    lines={[
      "[LIGHTHOUSE] Mobile performance score benchmarked at 98/100",
      "[SEO] Technical Schema.org markup parsed by Googlebot with zero errors",
      "[OPTIMIZE] Critical CSS inlined with sub-second LCP (Largest Contentful Paint)"
    ]}
    statLabel="CORE WEB VITALS"
    statVal="98/100 SPEED"
  />
);

const PDFSecurityConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="security.internal/redact/enclave"
    badge="PII REDACTION & AUDIT"
    accentColor="#d946ef"
    lines={[
      "[ENCLAVE] PyMuPDF security scanner initialized in secure runtime",
      "[REGEX] 14 sensitive Aadhaar / PAN numbers identified and redacted",
      "[COMPLIANCE] Irreversible pixel rasterization applied with audit hash log"
    ]}
    statLabel="AUDIT INTEGRITY"
    statVal="100% COMPLIANT"
  />
);

const PDFSplitterConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="tools.local/pdf-batch-splitter"
    badge="PYTHON DESKTOP UTILITY"
    accentColor="#6366f1"
    lines={[
      "[BATCH] Ingested 500-page bundled document archive",
      "[DECONSTRUCT] Extracted single-page records via custom regex filename matching",
      "[EXPORT] 500 documents cataloged and sorted into target folders in 3.4s"
    ]}
    statLabel="PROCESSING SPEED"
    statVal="500 PGS IN 3.4S"
  />
);

const ScorecardConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="analytics.internal/scorecard/metrics"
    badge="REAL-TIME METRICS MATRIX"
    accentColor="#0ea5e9"
    lines={[
      "[ANALYTICS] Ingested 50,000 raw performance event logs",
      "[ALGORITHM] Real-time team ranking algorithm calculated without lag",
      "[EXPORT] Automated PDF executive scorecard generated in 1.2s"
    ]}
    statLabel="METRIC ACCURACY"
    statVal="REAL-TIME RANKINGS"
  />
);

const EcommerceStoreConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="store-engine.internal/gateway/ledger"
    badge="TRANSACTIONAL STORE ENGINE"
    accentColor="#10b981"
    lines={[
      "[INVENTORY] Automated multi-channel stock sync executed",
      "[PAYMENT] Razorpay token verified with zero-trust cryptographic signature",
      "[ORDER] Coupon validation and automated invoice dispatch completed"
    ]}
    statLabel="PAYMENT SUCCESS"
    statVal="99.9% RELIABILITY"
  />
);

const WeatherConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="weather.mayur.dev/api/telemetry"
    badge="OPENWEATHER METEOROLOGY"
    accentColor="#38bdf8"
    lines={[
      "[REST API] OpenWeather worldwide atmospheric endpoints queried in 32ms",
      "[GEO CACHE] Cached local forecasts in browser localStorage for offline use",
      "[RENDER] Dynamic weather state transitions rendered at 60fps"
    ]}
    statLabel="QUERY LATENCY"
    statVal="32MS API RESPONSE"
  />
);

const SiddhivinayakConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="siddhivinayakpushpaknagar.com/projects"
    badge="REAL ESTATE PLATFORM"
    accentColor="#f59e0b"
    lines={[
      "[SHOWCASE] Pushpak Nagar residential towers & floor plans indexed",
      "[LEAD SYNC] Instant buyer inquiry routed to sales CRM webhook",
      "[VITALS] Responsive layout & SEO metadata verified in production"
    ]}
    statLabel="DEPLOYMENT"
    statVal="LIVE IN PRODUCTION"
  />
);

const TheHighnessConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="thehighness.in/wakad-residences"
    badge="LUXURY RESIDENCES"
    accentColor="#a855f7"
    lines={[
      "[PORTAL] 3 & 4 BHK Binary Infrastructure residences showcase",
      "[AMENITIES] Interactive location map & floor-plan viewport active",
      "[CONVERSION] Direct brochure & site-visit lead funnel live"
    ]}
    statLabel="STATUS"
    statVal="LIVE PRODUCTION"
  />
);

const InfiniJagtapConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="infini-jagtapcity.com/masterplan"
    badge="TOWNSHIP PORTAL"
    accentColor="#10b981"
    lines={[
      "[TOWNSHIP] Masterplan & residential cluster views rendered",
      "[INQUIRY] Mobile-first lead capture & brochure download active",
      "[PERF] Optimized asset delivery & responsive viewport scaling"
    ]}
    statLabel="UPTIME"
    statVal="LIVE PRODUCTION"
  />
);

const GenericConsole: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <GenericProjectConsole 
    number={number} 
    title={title} 
    route="architecture.mayur.dev/system"
    badge="SYSTEM ARCHITECTURE"
    accentColor="#8b5cf6"
    lines={[
      "[INIT] Production backend microservice pipeline initialized",
      "[DATABASE] Connection pool established with sub-millisecond query execution",
      "[STATUS] Health check passed with 100% uptime"
    ]}
    statLabel="UPTIME"
    statVal="99.98% RELIABLE"
  />
);

// Generic Reusable Console Component for remaining projects
const GenericProjectConsole: React.FC<{
  number: string;
  title: string;
  route: string;
  badge: string;
  accentColor: string;
  lines: string[];
  statLabel: string;
  statVal: string;
}> = ({ number, title, route, badge, accentColor, lines, statLabel, statVal }) => (
  <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 relative z-10 text-white/90 font-mono">
    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
        </div>
        <span className="text-white/30 text-xs ml-1">/</span>
        <span className="text-[10px] sm:text-xs text-white/70 font-bold uppercase tracking-wider">
          {route}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
        <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
          {badge}
        </span>
      </div>
    </div>

    <div className="my-auto py-3 space-y-2">
      <div className="rounded-xl border border-white/10 bg-black/50 p-3.5 space-y-2">
        {lines.map((line, lIdx) => (
          <div key={lIdx} className="flex items-center gap-2 text-[10px] sm:text-[11px] text-white/80">
            <span className="text-white/30">0{lIdx + 1}</span>
            <span style={{ color: lIdx === 1 ? accentColor : 'inherit' }}>{line}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="flex items-center justify-between text-[9px] text-white/40 border-t border-white/10 pt-2">
      <span className="font-bold" style={{ color: accentColor }}>
        {number} // {title}
      </span>
      <span className="text-white/70 font-bold">{statLabel}: {statVal}</span>
    </div>
  </div>
);
