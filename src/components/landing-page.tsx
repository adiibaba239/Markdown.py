'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, FileText, Sparkles, Download, Eye } from 'lucide-react';

type LandingPageProps = {
  onFileChange: (file: File | null) => void;
  onGetStarted: () => void;
};

const features = [
  {
    icon: <FileText className="h-7 w-7" />,
    title: 'PDF to Markdown',
    desc: 'Intelligent heuristic parsing converts your PDF structure into clean Markdown instantly.',
  },
  {
    icon: <Sparkles className="h-7 w-7" />,
    title: 'AI Enhancement',
    desc: 'Gemini 2.5 Flash polishes complex layouts that pattern matching alone cannot handle.',
  },
  {
    icon: <Eye className="h-7 w-7" />,
    title: 'Live Preview',
    desc: 'Edit Markdown and see a rendered preview side-by-side with your original PDF.',
  },
  {
    icon: <Download className="h-7 w-7" />,
    title: 'Export Instantly',
    desc: 'Download your converted and edited Markdown file with a single click.',
  },
];

export function LandingPage({ onFileChange, onGetStarted }: LandingPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileChange(file);
    if (e.target) e.target.value = '';
  };

  return (
    <div className="landing-root">
      {/* ── Animated background blobs ── */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      {/* ── Floating 3-D document cards ── */}
      <div className="scene" aria-hidden="true">
        <div className="doc-card doc-card--back" />
        <div className="doc-card doc-card--mid" />
        <div className="doc-card doc-card--front">
          <div className="doc-line" style={{ width: '70%' }} />
          <div className="doc-line" style={{ width: '90%' }} />
          <div className="doc-line" style={{ width: '55%' }} />
          <div className="doc-line doc-line--accent" style={{ width: '80%' }} />
          <div className="doc-line" style={{ width: '65%' }} />
          <div className="doc-line" style={{ width: '75%' }} />
        </div>
      </div>

      {/* ── Hero text ── */}
      <div className="hero-content">
        <div className="badge">✦ AI-Powered Document Conversion</div>
        <h1 className="hero-title">
          Turn any PDF into<br />
          <span className="gradient-text">clean Markdown</span>
        </h1>
        <p className="hero-sub">
          Upload a PDF. Get structured Markdown in seconds.<br />
          Edit live, enhance with AI, export instantly.
        </p>

        <div className="hero-actions">
          <Button
            size="lg"
            className="cta-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mr-2 h-5 w-5" />
            Upload PDF
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="cta-btn-outline"
            onClick={onGetStarted}
          >
            Open App
          </Button>
        </div>

        <Input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          className="hidden"
          accept=".pdf"
        />
      </div>

      {/* ── Feature cards ── */}
      <div className="features-grid">
        {features.map((f) => (
          <div key={f.title} className="feature-card">
            <div className="feature-icon">{f.icon}</div>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        /* ── Root ── */
        .landing-root {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
          padding: 2rem 1rem 4rem;
        }

        /* ── Blobs ── */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.35;
          animation: drift 12s ease-in-out infinite alternate;
        }
        .blob-1 {
          width: 520px; height: 520px;
          background: radial-gradient(circle, #7c3aed, #4b0082);
          top: -120px; left: -100px;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 400px; height: 400px;
          background: radial-gradient(circle, #8e44ad, #6d28d9);
          bottom: -80px; right: -80px;
          animation-delay: -4s;
        }
        .blob-3 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, #a855f7, #7c3aed);
          top: 40%; left: 55%;
          animation-delay: -8s;
        }
        @keyframes drift {
          from { transform: translate(0, 0) scale(1); }
          to   { transform: translate(40px, 30px) scale(1.08); }
        }

        /* ── 3-D scene ── */
        .scene {
          position: absolute;
          top: 8%;
          right: 6%;
          width: 220px;
          height: 280px;
          perspective: 900px;
        }
        .doc-card {
          position: absolute;
          width: 180px;
          height: 230px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(6px);
        }
        .doc-card--back {
          background: rgba(124, 58, 237, 0.18);
          transform: rotateY(-18deg) rotateX(8deg) translate(30px, 20px);
          animation: float3 7s ease-in-out infinite;
        }
        .doc-card--mid {
          background: rgba(142, 68, 173, 0.22);
          transform: rotateY(-14deg) rotateX(6deg) translate(15px, 10px);
          animation: float3 7s ease-in-out infinite;
          animation-delay: -1s;
        }
        .doc-card--front {
          background: rgba(255,255,255,0.08);
          transform: rotateY(-10deg) rotateX(4deg);
          animation: float3 7s ease-in-out infinite;
          animation-delay: -2s;
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .doc-line {
          height: 8px;
          border-radius: 4px;
          background: rgba(255,255,255,0.25);
        }
        .doc-line--accent {
          background: rgba(168, 85, 247, 0.7);
        }
        @keyframes float3 {
          0%, 100% { transform: rotateY(-10deg) rotateX(4deg) translateY(0); }
          50%       { transform: rotateY(-10deg) rotateX(4deg) translateY(-14px); }
        }
        .doc-card--back  { animation-name: float3back; }
        .doc-card--mid   { animation-name: float3mid; }
        @keyframes float3back {
          0%, 100% { transform: rotateY(-18deg) rotateX(8deg) translate(30px, 20px); }
          50%       { transform: rotateY(-18deg) rotateX(8deg) translate(30px, 6px); }
        }
        @keyframes float3mid {
          0%, 100% { transform: rotateY(-14deg) rotateX(6deg) translate(15px, 10px); }
          50%       { transform: rotateY(-14deg) rotateX(6deg) translate(15px, -4px); }
        }

        /* ── Hero content ── */
        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 680px;
          margin-bottom: 4rem;
        }
        .badge {
          display: inline-block;
          background: rgba(168, 85, 247, 0.2);
          border: 1px solid rgba(168, 85, 247, 0.4);
          color: #d8b4fe;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          padding: 0.35rem 1rem;
          border-radius: 999px;
          margin-bottom: 1.5rem;
        }
        .hero-title {
          font-size: clamp(2.4rem, 6vw, 4rem);
          font-weight: 800;
          line-height: 1.15;
          color: #fff;
          margin-bottom: 1.25rem;
        }
        .gradient-text {
          background: linear-gradient(90deg, #a855f7, #ec4899, #a855f7);
          background-size: 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        @keyframes shimmer {
          from { background-position: 0% center; }
          to   { background-position: 200% center; }
        }
        .hero-sub {
          color: rgba(255,255,255,0.65);
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 2.5rem;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .cta-btn {
          background: linear-gradient(135deg, #7c3aed, #a855f7);
          border: none;
          color: #fff;
          font-weight: 700;
          padding: 0.75rem 2rem;
          border-radius: 12px;
          box-shadow: 0 0 24px rgba(168, 85, 247, 0.45);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 36px rgba(168, 85, 247, 0.65);
        }
        .cta-btn-outline {
          border: 1px solid rgba(168, 85, 247, 0.5);
          color: #d8b4fe;
          background: rgba(168, 85, 247, 0.08);
          font-weight: 700;
          padding: 0.75rem 2rem;
          border-radius: 12px;
          transition: transform 0.2s, background 0.2s;
        }
        .cta-btn-outline:hover {
          transform: translateY(-2px);
          background: rgba(168, 85, 247, 0.18);
        }

        /* ── Feature cards ── */
        .features-grid {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.25rem;
          max-width: 900px;
          width: 100%;
        }
        .feature-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          padding: 1.5rem;
          backdrop-filter: blur(8px);
          transition: transform 0.25s, box-shadow 0.25s;
        }
        .feature-card:hover {
          transform: translateY(-6px) rotateX(2deg);
          box-shadow: 0 16px 40px rgba(124, 58, 237, 0.3);
        }
        .feature-icon {
          color: #a855f7;
          margin-bottom: 0.75rem;
        }
        .feature-title {
          color: #fff;
          font-weight: 700;
          font-size: 1rem;
          margin-bottom: 0.4rem;
        }
        .feature-desc {
          color: rgba(255,255,255,0.55);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        /* ── Responsive ── */
        @media (max-width: 640px) {
          .scene { display: none; }
        }
      `}</style>
    </div>
  );
}
