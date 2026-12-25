const agentRoutes = [
  "M17 13 H42 L56 25 H64",
  "M17 37 H42 L56 25 H64",
  "M80 25 H88 L102 13 H127",
  "M80 25 H88 L102 37 H127",
] as const;

export function AgentNetwork({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 144 50" className="h-11 w-full">
      <g fill="none" stroke="var(--chart-2)" strokeWidth="1.25" strokeOpacity="0.48" strokeLinecap="round" strokeLinejoin="round">
        {agentRoutes.map(route => <path key={route} d={route} />)}
      </g>

      <g stroke="var(--chart-2)" strokeWidth="1.25">
        {[[17, 13], [17, 37], [127, 13], [127, 37]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="7" fill="var(--card)" strokeOpacity="0.65" />
            <circle cx={x} cy={y} r="2.5" className="fill-chart-3 dark:fill-chart-1" stroke="none" />
          </g>
        ))}
        <rect x="61" y="14" width="22" height="22" rx="6" fill="var(--card)" />
        <path d="M68 25h8M72 21v8" strokeLinecap="round" strokeWidth="1.8" />
        <rect x="58" y="11" width="28" height="28" rx="8" fill="none" strokeOpacity="0.18" />
      </g>

      {active && agentRoutes.map((route, index) => (
        <circle key={route} r="2.6" className="fill-chart-3 dark:fill-chart-1">
          <animateMotion path={route} dur={`${1.65 + (index % 2) * 0.45}s`} begin={`${-index * 0.43}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

export function ServerStack({ active }: { active: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 96 66" className="h-14 w-[4.5rem] shrink-0 @min-[38rem]/about:h-16 @min-[38rem]/about:w-20">
      <g fill="none" stroke="var(--chart-2)" strokeOpacity="0.24" strokeWidth="1.25">
        <path d="M9 15H4v36h5M87 15h5v36h-5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M48 5V1M48 65v-4" strokeLinecap="round" />
      </g>
      {[8, 26, 44].map((y, index) => (
        <g key={y}>
          <rect x="11" y={y} width="74" height="14" rx="4" fill="var(--chart-2)" fillOpacity="0.08" className="stroke-chart-3 dark:stroke-chart-2" strokeOpacity="0.65" strokeWidth="1.25" />
          <circle cx="20" cy={y + 7} r="2.5" className="fill-chart-3 dark:fill-chart-1">
            {active && <animate attributeName="opacity" values="0.3;1;0.3" dur={`${1.55 + index * 0.25}s`} begin={`${-index * 0.4}s`} repeatCount="indefinite" />}
          </circle>
          <circle cx="28" cy={y + 7} r="1.7" fill="var(--chart-2)" opacity="0.44" />
          <path d={`M44 ${y + 5}H73M44 ${y + 9}H65`} fill="none" className="stroke-chart-3 dark:stroke-chart-1" strokeOpacity="0.58" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}
