import React, { useState, useEffect, useRef } from 'react';
import {
  BarChart3,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import gsap from 'gsap';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AiAssistantModal({ isOpen, onClose }) {
  const modalRef = useRef(null);
  const backdropRef = useRef(null);

  const [targetRole, setTargetRole] = useState('Full-Stack Developer');
  const [jobDescription, setJobDescription] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [evalError, setEvalError] = useState('');
  const [evalLoading, setEvalLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const tl = gsap.timeline();
      tl.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.2, ease: 'power2.out' }
      ).fromTo(
        modalRef.current,
        { scale: 0.94, y: 16, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.3, ease: 'back.out(1.2)' },
        '-=0.1'
      );
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runEvaluation = async () => {
    if (evalLoading) return;
    const trimmedRole = targetRole.trim();
    const trimmedJd = jobDescription.trim();

    if (!trimmedRole) {
      setEvalError('Please enter a target job market role.');
      return;
    }
    if (trimmedJd.length < 10) {
      setEvalError('Job description is required (please paste at least 10 characters of requirements).');
      return;
    }

    setEvalLoading(true);
    setEvalError('');

    try {
      const res = await fetch(`${API_BASE}/api/v1/ai/evaluate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetRole: trimmedRole,
          jobDescription: trimmedJd,
        }),
      });

      const payload = await res.json().catch(() => null);
      if (!res.ok || !payload?.success) {
        throw new Error(payload?.message || 'Evaluation service unavailable');
      }

      setEvaluation(payload.data);
    } catch (err) {
      setEvalError(
        err?.message && err.message !== 'Failed to fetch'
          ? err.message
          : 'Could not reach the Express backend (port 5000). Make sure both server (port 5000) and ai-service (port 8000) are running.'
      );
    } finally {
      setEvalLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-claw-black/55 backdrop-blur-sm"
      />

      <div
        ref={modalRef}
        className="relative w-full max-w-4xl max-h-[88vh] overflow-hidden rounded-2xl bg-[#CCA46E] border border-[#B58C54] shadow-2xl flex flex-col z-10"
        style={{
          boxShadow: '0 25px 60px -15px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.3)',
        }}
      >
        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between gap-3 border-b border-[#B58C54]/40 flex-shrink-0">
          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-[#5D3F14] font-bold tracking-wider">
            <BarChart3 className="w-4 h-4 text-claw-orange" />
            <span>AI PORTFOLIO MARKET EVALUATOR</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close AI portfolio evaluator"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-claw-black hover:bg-claw-orange text-white text-xs font-mono transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        {/* Evaluator Body */}
        <div className="px-6 py-5 overflow-y-auto space-y-5 flex-1">
          {/* Controls */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="block font-mono text-xs font-bold text-claw-steel uppercase mb-1">
                  Target Job Market Role <span className="text-claw-orange">*</span>
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g., Full-Stack Developer, AI Engineer, React Developer..."
                  maxLength={120}
                  className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5DAC8] text-sm font-sans text-claw-black placeholder:text-claw-steel/60 focus:outline-none focus:ring-2 focus:ring-claw-orange"
                />
              </div>

              <button
                onClick={runEvaluation}
                disabled={evalLoading}
                className="w-full px-4 py-2.5 rounded-lg bg-claw-orange hover:bg-claw-orangeHover text-white text-xs font-mono font-bold uppercase transition-colors cursor-pointer disabled:opacity-50"
              >
                {evalLoading ? 'Evaluating...' : 'Run Evaluation'}
              </button>
            </div>

            <div>
              <label className="block font-mono text-xs font-bold text-claw-steel uppercase mb-1">
                Job Description / Requirements <span className="text-claw-orange">*</span>
              </label>
              <textarea
                rows={4}
                required
                value={jobDescription}
                onChange={(e) => {
                  setJobDescription(e.target.value);
                  if (evalError) setEvalError('');
                }}
                placeholder="Required: Paste the job description or required skills (min 10 characters)..."
                maxLength={3000}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#E5DAC8] text-xs sm:text-sm text-claw-black placeholder:text-claw-steel/60 focus:outline-none focus:ring-2 focus:ring-claw-orange"
              />
            </div>
          </div>

          {evalError && (
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-claw-orange text-xs sm:text-sm font-mono text-claw-orange">
              {evalError}
            </div>
          )}

          {/* Results */}
          {evaluation && (
            <div className="space-y-4">
              {/* Score Banner */}
              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-claw-orange font-bold uppercase">
                    {evaluation.readinessLabel} · {evaluation.mode}
                  </span>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-claw-black">
                    {evaluation.targetRole}
                  </h3>
                  <p className="text-xs sm:text-sm text-claw-darkCharcoal leading-relaxed">
                    {evaluation.summary}
                  </p>
                </div>

                <div className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-claw-black text-white border-2 border-claw-orange">
                  <span className="font-display font-black text-3xl text-claw-orange leading-none">
                    {evaluation.overallScore}%
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/70 mt-1">
                    Match
                  </span>
                </div>
              </div>

              {/* Skill Match Breakdown */}
              <div className="p-5 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] space-y-3">
                <h4 className="font-mono text-xs font-bold text-claw-black uppercase tracking-wider">
                  Requirement Match Breakdown
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {evaluation.skillMatchBreakdown.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-white border border-[#E5DAC8] flex items-start gap-2.5"
                    >
                      {item.status === 'matched' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-claw-orange flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-mono text-xs font-bold text-claw-black">{item.skill}</p>
                        <p className="text-[11px] text-claw-steel mt-0.5 leading-snug">
                          {item.evidence}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gaps & Recommendations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] space-y-2">
                  <h4 className="font-mono text-xs font-bold text-claw-orange uppercase">
                    Market Gaps Identified
                  </h4>
                  {evaluation.gaps.length === 0 ? (
                    <p className="text-xs text-claw-darkCharcoal">
                      No core gaps detected for the selected requirements.
                    </p>
                  ) : (
                    <ul className="space-y-1.5 text-xs text-claw-darkCharcoal list-disc pl-4">
                      {evaluation.gaps.map((g, i) => (
                        <li key={i}>{g}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E5DAC8] space-y-2">
                  <h4 className="font-mono text-xs font-bold text-claw-black uppercase">
                    Actionable Next Steps
                  </h4>
                  <ul className="space-y-1.5 text-xs text-claw-darkCharcoal list-disc pl-4">
                    {evaluation.recommendations.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
