import type { FilesystemCopy } from './_i18n'

// The four boundary scenarios that put a reader "in the right place" — each a
// small static diagram in a shared 220×104 frame. Red marks the state that has
// to survive; dashed carbon marks the runtime that doesn't.

type FitCopy = Pick<FilesystemCopy['fit'], 'scenarios' | 'diagram'>

interface DiagramProps {
  t: FitCopy
}

function TimeDiagram({ t }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 220 104"
      className="block h-auto w-full"
      role="img"
      aria-label={t.scenarios.time.diagramLabel}
    >
      <rect
        x="6"
        y="16"
        width="118"
        height="50"
        rx="7"
        fill="none"
        strokeDasharray="3,3"
        className="stroke-carbon-800"
      />
      <text x="16" y="34" fontSize="8.5" className="font-mono fill-carbon-700">
        {t.diagram.sandbox}
      </text>
      <line x1="124" y1="10" x2="124" y2="72" className="stroke-carbon-800" />
      <text x="130" y="26" fontSize="8.5" className="font-mono fill-carbon-700">
        {t.diagram.ends}
      </text>
      <line
        x1="18"
        y1="52"
        x2="124"
        y2="52"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-brand-red-primary"
      />
      <line
        x1="132"
        y1="52"
        x2="196"
        y2="52"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2,7"
        opacity="0.45"
        className="stroke-brand-red-primary"
      />
      <path
        d="M198 46 L210 58 M210 46 L198 58"
        fill="none"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.6"
        className="stroke-brand-red-primary"
      />
      <text x="18" y="88" fontSize="8.5" className="font-mono fill-carbon-700">
        {t.diagram.stillRunning}
      </text>
    </svg>
  )
}

function SetupDiagram({ t }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 220 104"
      className="block h-auto w-full"
      role="img"
      aria-label={t.scenarios.setup.diagramLabel}
    >
      <rect
        x="6"
        y="30"
        width="46"
        height="44"
        rx="6"
        className="fill-brand-red-primary/[0.12] stroke-brand-red-primary"
      />
      <text x="29" y="56" textAnchor="middle" fontSize="8.5" className="font-mono fill-white">
        {t.diagram.repo}
      </text>
      <rect
        x="150"
        y="2"
        width="64"
        height="26"
        rx="6"
        fill="none"
        strokeDasharray="3,3"
        className="stroke-carbon-800"
      />
      <text
        x="182"
        y="20"
        textAnchor="middle"
        fontSize="8"
        className="font-mono fill-carbon-700"
      >{`${t.diagram.run} 1`}</text>
      <path
        d="M54 52 C 100 52, 104 16, 146 16"
        fill="none"
        strokeWidth="1.6"
        opacity="0.85"
        className="stroke-brand-red-primary"
      />
      <path
        d="M141 12 L147 16 L141 20"
        fill="none"
        strokeWidth="1.6"
        className="stroke-brand-red-primary"
      />
      <rect
        x="150"
        y="38"
        width="64"
        height="26"
        rx="6"
        fill="none"
        strokeDasharray="3,3"
        className="stroke-carbon-800"
      />
      <text
        x="182"
        y="56"
        textAnchor="middle"
        fontSize="8"
        className="font-mono fill-carbon-700"
      >{`${t.diagram.run} 2`}</text>
      <path
        d="M54 52 C 100 52, 104 52, 146 52"
        fill="none"
        strokeWidth="1.6"
        opacity="0.85"
        className="stroke-brand-red-primary"
      />
      <path
        d="M141 48 L147 52 L141 56"
        fill="none"
        strokeWidth="1.6"
        className="stroke-brand-red-primary"
      />
      <rect
        x="150"
        y="74"
        width="64"
        height="26"
        rx="6"
        fill="none"
        strokeDasharray="3,3"
        className="stroke-carbon-800"
      />
      <text
        x="182"
        y="92"
        textAnchor="middle"
        fontSize="8"
        className="font-mono fill-carbon-700"
      >{`${t.diagram.run} 3`}</text>
      <path
        d="M54 52 C 100 52, 104 88, 146 88"
        fill="none"
        strokeWidth="1.6"
        opacity="0.85"
        className="stroke-brand-red-primary"
      />
      <path
        d="M141 84 L147 88 L141 92"
        fill="none"
        strokeWidth="1.6"
        className="stroke-brand-red-primary"
      />
    </svg>
  )
}

function ConcurrencyDiagram({ t }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 220 104"
      className="block h-auto w-full"
      role="img"
      aria-label={t.scenarios.concurrency.diagramLabel}
    >
      {[
        { x: 14, label: `${t.diagram.agent} 1` },
        { x: 82, label: `${t.diagram.agent} 2` },
        { x: 150, label: `${t.diagram.agent} 3` },
      ].map(({ x, label }) => (
        <g key={label}>
          <rect
            x={x}
            y="8"
            width="56"
            height="26"
            rx="6"
            fill="none"
            strokeDasharray="3,3"
            className="stroke-carbon-800"
          />
          <text
            x={x + 28}
            y="25"
            textAnchor="middle"
            fontSize="8"
            className="font-mono fill-carbon-700"
          >
            {label}
          </text>
          <line
            x1={x + 28}
            y1="34"
            x2={x + 28}
            y2="58"
            strokeWidth="1.6"
            className="stroke-brand-red-primary"
          />
          <path
            d={`M${x + 24} 54 L${x + 28} 60 L${x + 32} 54`}
            fill="none"
            strokeWidth="1.6"
            className="stroke-brand-red-primary"
          />
        </g>
      ))}
      <rect
        x="14"
        y="62"
        width="192"
        height="32"
        rx="7"
        strokeWidth="1.6"
        className="fill-brand-red-primary/[0.12] stroke-brand-red-primary"
      />
      <text x="110" y="82" textAnchor="middle" fontSize="8.5" className="font-mono fill-white">
        {t.diagram.oneWorkspace}
      </text>
    </svg>
  )
}

function PortabilityDiagram({ t }: DiagramProps) {
  return (
    <svg
      viewBox="0 0 220 104"
      className="block h-auto w-full"
      role="img"
      aria-label={t.scenarios.portability.diagramLabel}
    >
      {[
        { x: 6, label: 'E2B' },
        { x: 60, label: 'MODAL' },
        { x: 114, label: 'CI' },
        { x: 168, label: t.diagram.local },
      ].map(({ x, label }) => (
        <g key={label}>
          <rect
            x={x}
            y="14"
            width="46"
            height="30"
            rx="6"
            fill="none"
            strokeDasharray="3,3"
            className="stroke-carbon-800"
          />
          <text
            x={x + 23}
            y="33"
            textAnchor="middle"
            fontSize="7.5"
            className="font-mono fill-carbon-700"
          >
            {label}
          </text>
          <line x1={x + 23} y1="44" x2={x + 23} y2="62" className="stroke-carbon-800" />
        </g>
      ))}
      <line
        x1="14"
        y1="62"
        x2="206"
        y2="62"
        strokeWidth="4"
        strokeLinecap="round"
        className="stroke-brand-red-primary"
      />
      <text x="14" y="86" fontSize="8.5" className="font-mono fill-carbon-700">
        {t.diagram.sameWorkspace}
      </text>
    </svg>
  )
}

const scenarios: {
  number: string
  key: keyof FitCopy['scenarios']
  Diagram: (props: DiagramProps) => React.JSX.Element
}[] = [
  {
    number: '01',
    key: 'time',
    Diagram: TimeDiagram,
  },
  {
    number: '02',
    key: 'setup',
    Diagram: SetupDiagram,
  },
  {
    number: '03',
    key: 'concurrency',
    Diagram: ConcurrencyDiagram,
  },
  {
    number: '04',
    key: 'portability',
    Diagram: PortabilityDiagram,
  },
]

export function FitScenarios({ copy: t }: { copy: FitCopy }) {
  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-4">
      {scenarios.map(({ number, key, Diagram }) => (
        <div
          key={key}
          className="grid content-start gap-[18px] border-t border-border-primary pt-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[10px] text-brand-red-primary">{number}</span>
            <span className="font-mono text-[10px] tracking-[0.05em] text-carbon-700">
              {t.scenarios[key].label}
            </span>
          </div>
          <Diagram t={t} />
          <p className="text-body-md leading-[1.45] text-white">{t.scenarios[key].description}</p>
        </div>
      ))}
    </div>
  )
}
