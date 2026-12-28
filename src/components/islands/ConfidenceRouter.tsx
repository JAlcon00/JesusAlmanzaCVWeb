import { useId, useMemo, useState } from 'react';
import { THRESHOLD_DEFAULT } from '../../i18n/shared';
import { fill } from '../../i18n/fill';
import type { RouterCopy, SampleAccount } from '../../i18n/types';

/*
 * Demo del enrutamiento por confianza de MatchCount (cuentas de muestra).
 * El control y las barras comparten la misma escala 0-1: la línea del umbral cruza todas las filas
 * y cada barra cambia de Nebula (automática) a Pulse (revisión humana) al quedar por debajo.
 */
type Props = { copy: RouterCopy; accounts: SampleAccount[]; note: string };

export default function ConfidenceRouter({ copy, accounts, note }: Props) {
  const sorted = useMemo(() => [...accounts].sort((a, b) => b.confidence - a.confidence), [accounts]);
  const [threshold, setThreshold] = useState(THRESHOLD_DEFAULT);
  const inputId = useId();

  const auto = sorted.filter((a) => a.confidence >= threshold).length;
  const review = sorted.length - auto;

  return (
    <div>
      <div className="router-row">
        <label htmlFor={inputId} className="font-semibold">
          {copy.label}
        </label>
        <output htmlFor={inputId} className="router-end text-3xl font-semibold tracking-[-0.03em] tabular-nums">
          {threshold.toFixed(2)}
        </output>
        <input
          id={inputId}
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          aria-valuetext={fill(copy.valueText, { value: threshold.toFixed(2), auto, review })}
          className="router-range router-track"
        />
      </div>

      <ul aria-label={copy.listLabel}>
        {sorted.map((acc) => {
          const ok = acc.confidence >= threshold;
          return (
            <li key={acc.code} className="router-row">
              <span className="truncate max-md:text-sm">{acc.source}</span>
              <span className="router-end text-muted tabular-nums max-md:text-sm">
                {acc.confidence.toFixed(2)} {ok ? copy.automaticOne : copy.inReviewOne}
              </span>
              <span aria-hidden="true" className="router-track router-lane">
                <span
                  className={`router-bar ${ok ? 'bg-ok' : 'bg-pulse'}`}
                  style={{ width: `calc((100% - 28px) * ${acc.confidence} + 14px)` }}
                />
                <span className="router-line" style={{ left: `calc(14px + (100% - 28px) * ${threshold})` }} />
              </span>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-1">
        <p aria-live="polite" className="font-semibold">
          {auto} {copy.automatic}, {review} {copy.inReview}
        </p>
        <p className="text-muted">{note}</p>
      </div>
    </div>
  );
}
