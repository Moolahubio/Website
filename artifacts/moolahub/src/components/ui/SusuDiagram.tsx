type SusuDiagramProps = {
  variant: "rotating" | "accumulating"
  className?: string
}

export function SusuDiagram({ variant, className = "" }: SusuDiagramProps) {
  if (variant === "rotating") {
    return (
      <svg
        viewBox="0 0 320 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <circle cx="160" cy="100" r="78" stroke="#DDD4C8" strokeWidth="1.5" />
        {[0, 72, 144, 216, 288].map((deg, i) => {
          const rad = (deg * Math.PI) / 180
          const x = 160 + Math.cos(rad) * 78
          const y = 100 + Math.sin(rad) * 78
          return (
            <g key={deg}>
              <circle
                cx={x}
                cy={y}
                r="18"
                fill={i === 0 ? "#0E9E6E" : "#FAF7F2"}
                stroke="#1A1612"
                strokeWidth="1.5"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill={i === 0 ? "#FAF7F2" : "#5C534A"}
                fontSize="11"
                fontFamily="Source Sans 3, sans-serif"
                fontWeight="600"
              >
                {String.fromCharCode(65 + i)}
              </text>
            </g>
          )
        })}
        <path
          d="M160 22 A78 78 0 0 1 238 100"
          stroke="#C45C3E"
          strokeWidth="2"
          strokeLinecap="round"
          markerEnd="url(#arrow)"
        />
        <defs>
          <marker
            id="arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L0,6 L6,3 z" fill="#C45C3E" />
          </marker>
        </defs>
        <text
          x="160"
          y="104"
          textAnchor="middle"
          fill="#1A1612"
          fontSize="13"
          fontFamily="Source Sans 3, sans-serif"
          fontWeight="600"
        >
          pot
        </text>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="40"
        y="40"
        width="240"
        height="24"
        rx="12"
        fill="#E8F2EE"
        stroke="#0E9E6E"
        strokeWidth="1.5"
      />
      <rect
        x="40"
        y="40"
        width="156"
        height="24"
        rx="12"
        fill="#0E9E6E"
        opacity="0.85"
      />
      <text
        x="160"
        y="56"
        textAnchor="middle"
        fill="#FAF7F2"
        fontSize="11"
        fontFamily="Source Sans 3, sans-serif"
        fontWeight="600"
      >
        65% of shared target
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={52 + i * 62}
            y="92"
            width="48"
            height="56"
            rx="8"
            fill="#FAF7F2"
            stroke="#DDD4C8"
            strokeWidth="1.5"
          />
          <rect
            x={52 + i * 62}
            y={148 - i * 8}
            width="48"
            height={8 + i * 8}
            rx="4"
            fill="#D4A853"
            opacity={0.35 + i * 0.15}
          />
        </g>
      ))}
      <path
        d="M40 170 H280"
        stroke="#C45C3E"
        strokeWidth="1.5"
        strokeDasharray="4 6"
      />
      <text
        x="160"
        y="188"
        textAnchor="middle"
        fill="#8A8076"
        fontSize="10"
        fontFamily="Source Sans 3, sans-serif"
        letterSpacing="0.12em"
      >
        24H TIMELOCK
      </text>
    </svg>
  )
}
