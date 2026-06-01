type PotIllustrationProps = {
  className?: string
}

export function PotIllustration({ className = "" }: PotIllustrationProps) {
  return (
    <svg
      viewBox="0 0 420 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="210" cy="430" rx="150" ry="18" fill="#0E9E6E" opacity="0.08" />
      <path
        d="M95 180 C95 120 145 75 210 75 C275 75 325 120 325 180 L325 320 C325 370 275 405 210 405 C145 405 95 370 95 320 Z"
        fill="#FAF7F2"
        stroke="#1A1612"
        strokeWidth="2.5"
      />
      <path
        d="M118 178 C118 132 158 98 210 98 C262 98 302 132 302 178"
        stroke="#C45C3E"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse
        cx="210"
        cy="178"
        rx="92"
        ry="16"
        fill="#E8F2EE"
        stroke="#0E9E6E"
        strokeWidth="2"
      />
      <path
        d="M145 250 C165 290 255 290 275 250"
        stroke="#D4A853"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="168" cy="228" r="14" fill="#D4A853" opacity="0.35" />
      <circle cx="210" cy="242" r="18" fill="#0E9E6E" opacity="0.12" />
      <circle cx="252" cy="220" r="11" fill="#C45C3E" opacity="0.28" />
      <path
        d="M132 318 L288 318"
        stroke="#DDD4C8"
        strokeWidth="1.5"
        strokeDasharray="6 8"
      />
      <g stroke="#1A1612" strokeWidth="1.5" opacity="0.35">
        <path d="M60 130 L78 148 M360 130 L342 148" strokeLinecap="round" />
        <path d="M48 210 L72 210 M348 210 L372 210" strokeLinecap="round" />
      </g>
      <text
        x="210"
        y="352"
        textAnchor="middle"
        fill="#0E9E6E"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="28"
        fontWeight="600"
      >
        $USDC
      </text>
    </svg>
  )
}
