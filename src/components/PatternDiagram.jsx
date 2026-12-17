import React from 'react';

export function PatternDiagram({ diagramData }) {
  if (!diagramData) return null;

  const { sequence = [], missingIdx = -1, stepLabel = '', mode = 'sequence' } = diagramData;

  return (
    <div className="w-full flex flex-col items-center justify-center my-2">
      {/* Jump Rule Arcs Row for sequence visual clarity */}
      <div className="flex items-center justify-center gap-1 sm:gap-3 flex-wrap">
        {sequence.map((val, idx) => {
          const isMissing = idx === missingIdx || val === '?';
          const showArrow = idx < sequence.length - 1;
          const nextIsMissing = idx + 1 === missingIdx || sequence[idx + 1] === '?';

          return (
            <React.Fragment key={idx}>
              <div
                className={`w-11 h-11 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center font-display font-900 text-xl sm:text-3xl shadow-lg transition-all ${
                  isMissing
                    ? 'bg-gradient-to-b from-amber-400 to-yellow-300 text-slate-950 border-2 border-white shadow-[0_0_24px_rgba(250,204,21,0.75)] animate-pulse'
                    : 'bg-[#1a0f44] text-white border-2 border-cyan-400/50 shadow-[0_0_16px_rgba(56,189,248,0.25)]'
                }`}
              >
                {isMissing ? '?' : val}
              </div>

              {showArrow && (
                <div className="flex flex-col items-center justify-center px-0.5">
                  {mode === 'rule_shown' && stepLabel ? (
                    <span className="text-[11px] sm:text-xs font-black text-cyan-300 bg-cyan-950/80 border border-cyan-400/40 px-2 py-0.5 rounded-full mb-0.5">
                      {stepLabel}
                    </span>
                  ) : mode === 'find_rule' ? (
                    <span className="text-[11px] sm:text-xs font-black text-amber-300 bg-amber-950/80 border border-amber-400/40 px-2 py-0.5 rounded-full mb-0.5">
                      ?
                    </span>
                  ) : (!isMissing && !nextIsMissing && stepLabel && idx === 0) ? (
                    <span className="text-[11px] sm:text-xs font-black text-emerald-300 bg-emerald-950/80 border border-emerald-400/40 px-2 py-0.5 rounded-full mb-0.5">
                      {stepLabel}
                    </span>
                  ) : null}
                  <span className="text-purple-300 font-black text-lg sm:text-xl leading-none">→</span>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
