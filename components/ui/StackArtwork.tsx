/**
 * Hero artwork: the four layers REXSIS builds, drawn as an isometric stack
 * with a signal travelling up through them.
 */
const HALF_W = 190.5;
const HALF_H = 110;
const DEPTH = 12;
const CX = 208;
const GAP = 118;

// Maps a flat 220x220 drawing onto the top face of a plate.
const iso = (y: number) => `matrix(0.866 0.5 -0.866 0.5 ${CX} ${y})`;

function InterfaceDetail() {
  return (
    <g fill="none" stroke="#f5f3ed" strokeOpacity="0.5">
      <rect x="22" y="22" width="176" height="22" rx="3" />
      <rect x="22" y="56" width="104" height="80" rx="3" fill="#f5f3ed" fillOpacity="0.1" />
      <path d="M142 62h56M142 78h56M142 94h38" strokeWidth="5" />
      <rect x="22" y="150" width="52" height="48" rx="3" />
      <rect x="84" y="150" width="52" height="48" rx="3" />
      <rect x="146" y="150" width="52" height="48" rx="3" />
    </g>
  );
}

function ApplicationDetail() {
  return (
    <g fill="none" stroke="#f5f3ed" strokeOpacity="0.35">
      {[30, 90, 150].map((x) =>
        [30, 90, 150].map((y) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="40" height="40" rx="3" />
        )),
      )}
      <path d="M70 50h20M130 110h20M50 130v20M170 70v20M130 170h20" />
    </g>
  );
}

const nodes = [
  [40, 60], [48, 160], [105, 38], [110, 110], [112, 182], [178, 72], [172, 158],
] as const;
const edges = [
  [0, 2], [0, 3], [1, 3], [1, 4], [2, 3], [2, 5], [3, 5], [3, 6], [3, 4], [4, 6], [5, 6],
] as const;

function IntelligenceDetail() {
  return (
    <g>
      <g stroke="#fff" strokeOpacity="0.45">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 3 ? 13 : 7} fill="#fff" />
      ))}
    </g>
  );
}

function InfrastructureDetail() {
  return (
    <g fill="#f5f3ed" fillOpacity="0.35">
      {Array.from({ length: 8 }, (_, i) =>
        Array.from({ length: 8 }, (_, j) => (
          <circle key={`${i}-${j}`} cx={26 + i * 24} cy={26 + j * 24} r="2.4" />
        )),
      )}
    </g>
  );
}

const layers = [
  { name: "Interface", Detail: InterfaceDetail },
  { name: "Application", Detail: ApplicationDetail },
  { name: "Intelligence", Detail: IntelligenceDetail, accent: true },
  { name: "Infrastructure", Detail: InfrastructureDetail },
];

export function StackArtwork({ className = "" }: { className?: string }) {
  const top = 14;
  // Construction lines joining matching corners of the exploded layers.
  const guides = [
    [CX - HALF_W, top + HALF_H],
    [CX + HALF_W, top + HALF_H],
    [CX, top + HALF_H * 2],
  ];
  return (
    <svg
      viewBox="0 0 600 610"
      role="img"
      aria-label="Four connected layers that REXSIS builds: interface, application, intelligence and infrastructure"
      className={className}
    >
      {guides.map(([x, y], index) => (
        <g key={x} className="rise" style={{ animationDelay: "900ms" }}>
          <path d={`M${x} ${y + 3 * GAP}V${y}`} stroke="#f5f3ed" strokeOpacity="0.2" strokeDasharray="3 5" />
          <path
            className="signal"
            d={`M${x} ${y + 3 * GAP}V${y}`}
            stroke="#a3acff"
            strokeWidth="2"
            style={{ animationDelay: `${index * -1.1}s` }}
          />
        </g>
      ))}
      {/* Draw from the bottom layer up so upper plates overlap lower ones. */}
      {layers
        .map((layer, index) => ({ ...layer, index }))
        .reverse()
        .map(({ name, Detail, accent, index }) => {
          const y = top + index * GAP;
          const mid = y + HALF_H;
          const left = CX - HALF_W;
          const right = CX + HALF_W;
          return (
            <g key={name} className="layer" style={{ animationDelay: `${250 + (3 - index) * 140}ms` }}>
              <g className="layer-body">
                <path
                  d={`M${left} ${mid}L${CX} ${y + HALF_H * 2}V${y + HALF_H * 2 + DEPTH}L${left} ${mid + DEPTH}Z`}
                  fill={accent ? "#242d9c" : "#0b0b0c"}
                  stroke="#f5f3ed"
                  strokeOpacity="0.18"
                />
                <path
                  d={`M${CX} ${y + HALF_H * 2}L${right} ${mid}V${mid + DEPTH}L${CX} ${y + HALF_H * 2 + DEPTH}Z`}
                  fill={accent ? "#1c2377" : "#161617"}
                  stroke="#f5f3ed"
                  strokeOpacity="0.18"
                />
                <path
                  className="plate-top"
                  d={`M${CX} ${y}L${right} ${mid}L${CX} ${y + HALF_H * 2}L${left} ${mid}Z`}
                  fill={accent ? "#3541d9" : "#1d1d20"}
                  fillOpacity={accent ? 0.96 : 0.92}
                  stroke={accent ? "#a3acff" : "rgba(245,243,237,0.34)"}
                />
                <g transform={iso(y)}>
                  <Detail />
                </g>
                <path d={`M${right + 6} ${mid}h20`} stroke="#f5f3ed" strokeOpacity="0.4" />
                <text
                  x={right + 34}
                  y={mid}
                  dominantBaseline="middle"
                  className="stack-label"
                  fill={accent ? "#a3acff" : "#a7a69f"}
                >
                  {name}
                </text>
              </g>
            </g>
          );
        })}
    </svg>
  );
}
