import { useId } from 'react';

export default function ProjectArtwork({ slug, title }) {
  const patternId = useId();

  const renderScene = () => {
    switch (slug) {
      case 'armadrillo':
        return (
          <g>
            <circle
              cx="260"
              cy="165"
              r="116"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <circle
              cx="260"
              cy="165"
              r="82"
              fill="none"
              stroke="var(--accent-signal)"
              strokeWidth="1.5"
              opacity="0.88"
            />
            <circle
              cx="260"
              cy="165"
              r="42"
              fill="none"
              stroke="var(--accent-telemetry)"
              strokeWidth="1.2"
            />
            <line x1="115" y1="165" x2="405" y2="165" stroke="var(--border-hairline)" strokeWidth="1" />
            <line x1="260" y1="30" x2="260" y2="300" stroke="var(--border-hairline)" strokeWidth="1" />
            <rect
              x="230"
              y="145"
              width="60"
              height="40"
              rx="6"
              fill="var(--bg-elevated)"
              stroke="var(--accent-signal)"
              strokeWidth="2"
            />
            <circle cx="260" cy="165" r="8" fill="var(--accent-signal)" />
            <path d="M356 84 L470 84 L496 108" fill="none" stroke="var(--accent-telemetry)" strokeWidth="1.2" />
            <text x="362" y="76" fill="var(--ink-secondary)" fontSize="11" fontFamily="JetBrains Mono">
              CAM // DEPTH 14.2M
            </text>
            <text x="42" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              CRAWLER_TELEMETRY :: ACTIVE
            </text>
          </g>
        );
      case 'ai-budget-benchmark':
        return (
          <g>
            {[
              { y: 74, w: 328, label: 'QWEN-1.5B Q4', val: '18.4 tok/s', accent: true },
              { y: 124, w: 262, label: 'GEMMA-2B Q4', val: '13.1 tok/s', accent: false },
              { y: 174, w: 206, label: 'PHI-3 MINI', val: '9.6 tok/s', accent: false },
              { y: 224, w: 148, label: 'LLAMA-3B Q4', val: '6.8 tok/s', accent: false },
            ].map((bar) => (
              <g key={bar.label}>
                <text x="48" y={bar.y - 8} fill="var(--ink-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">
                  {bar.label}
                </text>
                <rect
                  x="48"
                  y={bar.y}
                  width="366"
                  height="20"
                  rx="3"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-hairline)"
                />
                <rect
                  x="48"
                  y={bar.y}
                  width={bar.w}
                  height="20"
                  rx="3"
                  fill={bar.accent ? 'var(--accent-signal)' : 'var(--accent-telemetry)'}
                  opacity={bar.accent ? '0.92' : '0.45'}
                />
                <text x="426" y={bar.y + 14} fill="var(--ink-primary)" fontSize="10.5" fontFamily="JetBrains Mono">
                  {bar.val}
                </text>
              </g>
            ))}
            <text x="48" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              RUST_HARNESS // TARGET &lt;₹10K ANDROID
            </text>
          </g>
        );
      case 'coffee-bean-tray-report':
        return (
          <g>
            {[
              [48, 40],
              [476, 40],
              [48, 256],
              [476, 256],
            ].map(([x, y], idx) => (
              <g key={idx} transform={`translate(${x}, ${y})`}>
                <rect width="26" height="26" fill="none" stroke="var(--ink-primary)" strokeWidth="2" />
                <rect x="5" y="5" width="7" height="7" fill="var(--ink-primary)" />
                <rect x="14" y="14" width="7" height="7" fill="var(--accent-signal)" />
              </g>
            ))}
            <rect
              x="92"
              y="62"
              width="366"
              height="198"
              rx="8"
              fill="none"
              stroke="var(--border-strong)"
              strokeDasharray="5 5"
            />
            {[
              [148, 116, false],
              [216, 110, false],
              [286, 124, true],
              [356, 112, false],
              [412, 132, false],
              [162, 196, false],
              [238, 204, false],
              [318, 194, false],
              [392, 202, true],
            ].map(([cx, cy, defect], idx) => (
              <g key={idx}>
                <ellipse
                  cx={cx}
                  cy={cy}
                  rx="18"
                  ry="12"
                  transform={`rotate(${(idx * 23) % 180} ${cx} ${cy})`}
                  fill="var(--bg-elevated)"
                  stroke={defect ? 'var(--accent-signal)' : 'var(--accent-telemetry)'}
                  strokeWidth="1.8"
                />
                <rect
                  x={cx - 24}
                  y={cy - 18}
                  width="48"
                  height="36"
                  fill="none"
                  stroke={defect ? 'var(--accent-signal)' : 'var(--border-strong)'}
                  strokeWidth="0.9"
                  strokeDasharray="3 3"
                />
              </g>
            ))}
            <text x="92" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              ARUCO_CALIB :: ARCFACE FRONT/BACK MATCH
            </text>
          </g>
        );
      case 'bedrock':
        return (
          <g>
            {[
              [120, 110, 265, 165],
              [120, 235, 265, 165],
              [265, 165, 410, 95],
              [265, 165, 425, 230],
              [120, 110, 265, 65],
              [265, 65, 410, 95],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={idx < 3 ? 'var(--accent-signal)' : 'var(--border-strong)'}
                strokeWidth={idx < 3 ? '1.8' : '1.2'}
              />
            ))}
            {[
              [120, 110, 'ASSET_04', false],
              [120, 235, 'LOG_881', false],
              [265, 65, 'SOP_REF', false],
              [265, 165, 'ROOT_CAUSE', true],
              [410, 95, 'BEARING', false],
              [425, 230, 'ACTION', false],
            ].map(([cx, cy, lbl, primary]) => (
              <g key={lbl}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={primary ? 32 : 22}
                  fill="var(--bg-surface)"
                  stroke={primary ? 'var(--accent-signal)' : 'var(--accent-telemetry)'}
                  strokeWidth={primary ? '2.2' : '1.4'}
                />
                <text
                  x={cx}
                  y={cy + 4}
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="9"
                  fontFamily="JetBrains Mono"
                >
                  {lbl}
                </text>
              </g>
            ))}
            <text x="48" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              GRAPH_RAG // MULTI-HOP FAILURE TRACE
            </text>
          </g>
        );
      case 'evidence-chain':
        return (
          <g>
            <line x1="78" y1="165" x2="472" y2="165" stroke="var(--accent-signal)" strokeWidth="2" />
            {[
              { x: 96, tag: 'EXH-01', sub: 'OCR DOC' },
              { x: 212, tag: 'EXH-02', sub: 'TIMELINE' },
              { x: 328, tag: 'RAG-15', sub: 'STATUTES' },
              { x: 444, tag: 'PDF', sub: 'DOSSIER' },
            ].map((node, i) => (
              <g key={node.tag}>
                <circle
                  cx={node.x}
                  cy="165"
                  r="8"
                  fill={i === 2 ? 'var(--accent-signal)' : 'var(--accent-telemetry)'}
                />
                <rect
                  x={node.x - 42}
                  y={i % 2 === 0 ? 74 : 194}
                  width="84"
                  height="58"
                  rx="6"
                  fill="var(--bg-elevated)"
                  stroke="var(--border-strong)"
                />
                <text
                  x={node.x}
                  y={i % 2 === 0 ? 100 : 220}
                  textAnchor="middle"
                  fill="var(--ink-primary)"
                  fontSize="11"
                  fontFamily="JetBrains Mono"
                >
                  {node.tag}
                </text>
                <text
                  x={node.x}
                  y={i % 2 === 0 ? 118 : 238}
                  textAnchor="middle"
                  fill="var(--ink-secondary)"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono"
                >
                  {node.sub}
                </text>
              </g>
            ))}
            <text x="48" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              EVIDENCE_CHAIN // 15+ INDIAN LAWS
            </text>
          </g>
        );
      case 'agentcraft':
        return (
          <g>
            <rect
              x="54"
              y="114"
              width="124"
              height="96"
              rx="10"
              fill="var(--bg-elevated)"
              stroke="var(--accent-telemetry)"
              strokeWidth="1.5"
            />
            <text
              x="116"
              y="156"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="11.5"
              fontFamily="JetBrains Mono"
            >
              TELEGRAM
            </text>
            <text
              x="116"
              y="176"
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontSize="9.5"
              fontFamily="JetBrains Mono"
            >
              BOT GATEWAY
            </text>

            <rect
              x="218"
              y="96"
              width="124"
              height="132"
              rx="10"
              fill="var(--bg-surface)"
              stroke="var(--accent-signal)"
              strokeWidth="2"
            />
            <text
              x="280"
              y="152"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="12"
              fontFamily="JetBrains Mono"
            >
              FASTAPI
            </text>
            <text
              x="280"
              y="174"
              textAnchor="middle"
              fill="var(--accent-signal)"
              fontSize="9.5"
              fontFamily="JetBrains Mono"
            >
              AGENT CORE
            </text>

            <rect x="382" y="76" width="116" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text
              x="440"
              y="116"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="10.5"
              fontFamily="JetBrains Mono"
            >
              PGVECTOR
            </text>

            <rect x="382" y="172" width="116" height="72" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <text
              x="440"
              y="212"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="10.5"
              fontFamily="JetBrains Mono"
            >
              REDIS
            </text>

            <line x1="178" y1="162" x2="218" y2="162" stroke="var(--accent-signal)" strokeWidth="1.8" />
            <line x1="342" y1="136" x2="382" y2="112" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="342" y1="188" x2="382" y2="208" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="54" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              SAAS_CONTROL_PLANE // DOCKERIZED
            </text>
          </g>
        );
      default:
        return (
          <g>
            <rect x="54" y="64" width="196" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
            <rect x="300" y="64" width="196" height="196" rx="8" fill="var(--bg-surface)" stroke="var(--accent-signal)" strokeWidth="1.8" />
            <text x="72" y="96" fill="var(--accent-telemetry)" fontSize="11" fontFamily="JetBrains Mono">
              # C23 AST
            </text>
            <text x="72" y="124" fill="var(--ink-secondary)" fontSize="10.5" fontFamily="JetBrains Mono">
              ## zero-deps
            </text>
            <text x="72" y="152" fill="var(--ink-muted)" fontSize="10.5" fontFamily="JetBrains Mono">
              - win32 / x11
            </text>
            <text x="72" y="180" fill="var(--ink-muted)" fontSize="10.5" fontFamily="JetBrains Mono">
              - 0 KB npm
            </text>

            <path d="M258 148 L292 148 M284 141 L292 148 L284 155" fill="none" stroke="var(--accent-signal)" strokeWidth="1.8" />
            <path d="M292 174 L258 174 M266 167 L258 174 L266 181" fill="none" stroke="var(--accent-telemetry)" strokeWidth="1.8" />

            <rect x="320" y="92" width="110" height="14" rx="2" fill="var(--ink-primary)" opacity="0.85" />
            <rect x="320" y="120" width="146" height="8" rx="2" fill="var(--ink-secondary)" opacity="0.45" />
            <rect x="320" y="140" width="128" height="8" rx="2" fill="var(--ink-secondary)" opacity="0.45" />
            <rect x="320" y="168" width="152" height="58" rx="4" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
            <text x="54" y="296" fill="var(--ink-muted)" fontSize="11" fontFamily="JetBrains Mono">
              NATIVE_BINARY :: BIDIRECTIONAL SYNC
            </text>
          </g>
        );
    }
  };

  return (
    <div
      data-testid={`artwork-${slug}`}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <svg
        viewBox="0 0 550 330"
        role="img"
        aria-label={`${title} technical schematic visual`}
        className="h-full w-full"
      >
        <defs>
          <pattern id={patternId} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--grid-line)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="550" height="330" fill={`url(#${patternId})`} />
        {renderScene()}
      </svg>
    </div>
  );
}
