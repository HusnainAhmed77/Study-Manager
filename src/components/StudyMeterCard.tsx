'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

const RING_R = 58;
const RING_C = 2 * Math.PI * RING_R;
const RING_ARC = 30;
const RING_SEGMENTS = Array.from({ length: 10 }, (_, i) => i);
const RING_CX = 352;
const RING_CY = 158;
const ALERT = 0.8;

const ROW_WIDTHS = [110, 84, 124, 96, 108];
const ROW_Y = [90, 124, 158, 192, 226];

const CHECK_PATH = 'M0 5.5 L4 9.5 L11 1.5';

function RowIcon({ row, done }: { row: number; done: boolean }) {
  const x = 58;
  const y = ROW_Y[row];
  return (
    <g className="meter-row-icon">
      <rect
        x={x}
        y={y}
        width={28}
        height={28}
        rx={8}
        fill={done ? 'var(--accent-soft)' : 'var(--raised)'}
        stroke={done ? 'var(--accent)' : 'var(--line)'}
        strokeWidth="2"
      />
      {done && (
        <path
          d={CHECK_PATH}
          transform={`translate(${x + 6.5} ${y + 8})`}
          fill="none"
          stroke="var(--accent-text)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <rect x={98} y={y + 8} width={ROW_WIDTHS[row]} height={12} rx={6} fill="var(--bar)" />
    </g>
  );
}

export default function StudyMeterCard() {
  const { getProgressStats } = useApp();
  const stats = getProgressStats();
  const total = stats.totalTasks;
  const completed = stats.completedTasks;
  const used = total > 0 ? completed / total : 0;
  const pct = total > 0 ? Math.round(used * 100) : 0;
  const full = total > 0 && completed >= total;
  const warn = used >= ALERT;
  const litColor = warn ? 'var(--warn)' : 'var(--accent)';

  const rowsDone = total > 0 ? Math.max(1, Math.round(used * ROW_Y.length)) : 0;

  const status =
    total === 0
      ? 'No tasks yet. Add subjects, then generate a plan.'
      : full
        ? 'All tasks done. Great work.'
        : warn
          ? `${pct}% done. Almost at 100%.`
          : `${pct}% done. Goal at 80%.`;

  return (
    <article className="meter-card" data-tour="meter-card">
      <svg
        className="meter-svg"
        viewBox="0 0 480 292"
        role="img"
        aria-label={`Study plan progress: ${pct}% of tasks done`}
      >
        <rect
          x="12"
          y="8"
          width="456"
          height="276"
          rx="20"
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="2"
        />
        <rect
          x="36"
          y="40"
          width="408"
          height="232"
          rx="14"
          fill="var(--raised)"
          stroke="var(--line)"
          strokeWidth="2"
        />
        <circle cx="56" cy="58" r="4" fill="var(--bar)" />
        <circle cx="72" cy="58" r="4" fill="var(--bar)" />
        <circle cx="88" cy="58" r="4" fill="var(--bar)" />
        <rect x="190" y="53" width="100" height="10" rx="5" fill="var(--bar)" />
        <circle className="meter-pulse" cx="424" cy="58" r="5" fill={litColor} />

        {ROW_Y.map((_, row) => (
          <RowIcon key={row} row={row} done={row < rowsDone} />
        ))}

        {RING_SEGMENTS.map(i => (
          <circle
            key={`bg-${i}`}
            cx={RING_CX}
            cy={RING_CY}
            r={RING_R}
            fill="none"
            stroke="var(--bar)"
            strokeWidth="16"
            strokeDasharray={`${RING_ARC} ${RING_C - RING_ARC}`}
            transform={`rotate(${-90 + i * 36} ${RING_CX} ${RING_CY})`}
          />
        ))}
        {RING_SEGMENTS.map(i => (
          <circle
            key={`lit-${i}`}
            className="meter-seg"
            cx={RING_CX}
            cy={RING_CY}
            r={RING_R}
            fill="none"
            stroke={litColor}
            strokeWidth="16"
            strokeDasharray={`${RING_ARC} ${RING_C - RING_ARC}`}
            transform={`rotate(${-90 + i * 36} ${RING_CX} ${RING_CY})`}
            opacity={Math.max(0, Math.min(1, used * 10 - i))}
          />
        ))}
        <text
          x={RING_CX}
          y={RING_CY + 4}
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          fill="var(--ink)"
        >
          {pct}%
        </text>
        <text
          x={RING_CX}
          y={RING_CY + 22}
          textAnchor="middle"
          fontSize="11"
          fill="var(--ink-muted)"
        >
          done
        </text>

        {warn && (
          <g className="meter-toast">
            <rect
              x="280"
              y="232"
              width="148"
              height="30"
              rx="15"
              fill="var(--raised)"
              stroke="var(--line)"
              strokeWidth="2"
            />
            <circle cx="298" cy="247" r="8" fill={litColor} />
            <path
              d="M294 247 l2.5 2.5 l5 -5"
              fill="none"
              stroke="var(--on-accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="312" y="251" fontSize="12" fontWeight="500" fill="var(--ink)">
              {full ? 'Goal reached' : '80% goal'}
            </text>
          </g>
        )}
      </svg>

      <div className="meter-body">
        <h2 className="meter-title">Study plan</h2>
        <p className="meter-subtitle">All subjects, all time</p>

        <p className="meter-count">
          <span className="meter-count-value">{completed}</span> of {total} tasks
        </p>

        <div
          role="meter"
          aria-label="Tasks completed"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={completed}
          aria-valuetext={`${completed} of ${total} tasks`}
          className="meter-bar"
        >
          <div
            aria-hidden="true"
            className={`meter-bar-fill ${warn ? 'warn' : ''}`}
            style={{ transform: `scaleX(${used})` }}
          />
          <div aria-hidden="true" className="meter-bar-tick" />
        </div>

        <p className="meter-status" aria-live="polite">
          {status}
        </p>

        <div className="meter-actions">
          <Link href="/tasks" className="meter-btn meter-btn-primary">
            Open tasks
          </Link>
          <Link href="/progress" className="meter-btn meter-btn-ghost">
            View progress
          </Link>
        </div>
      </div>
    </article>
  );
}
