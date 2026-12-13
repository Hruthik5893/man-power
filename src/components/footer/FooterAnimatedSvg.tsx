import "@/styles/footer-svg.css";

export function FooterAnimatedSvg() {
  return (
    <div className="footer-art-wrap" aria-hidden="true">
      <svg
        viewBox="0 0 1440 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="footer-art-svg"
      >
        {/* Subtle horizon watermark */}
        <text
          x="720"
          y="168"
          textAnchor="middle"
          fill="rgba(255,255,255,0.045)"
          fontSize="112"
          fontWeight="800"
          letterSpacing="12"
        >
          KBM MANPOWER
        </text>

        {/* Connecting workforce network arcs */}
        <path
          d="M120 120 Q420 26 760 110 T1320 96"
          stroke="rgba(212,168,42,0.42)"
          strokeWidth="1.2"
          className="art-arc-flow"
        />
        <path
          d="M210 140 Q560 44 920 118 T1260 132"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
          className="art-arc-flow"
        />

        {/* Rising boiler / plant steam */}
        <path
          d="M148 80 C142 68 156 58 148 44"
          stroke="rgba(247,248,250,0.5)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="art-steam"
        />
        <path
          d="M162 84 C156 72 170 62 162 48"
          stroke="rgba(212,168,42,0.55)"
          strokeWidth="1.4"
          strokeLinecap="round"
          className="art-steam is-delay"
        />

        {/* Industrial skyline line art */}
        <g
          className="art-draw"
          stroke="#d4a82a"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Baseline */}
          <path d="M0 184 H1440" />

          {/* Left factory & boiler stack */}
          <path d="M56 184 V128 L104 146 V128 L152 146 V92 H170 V146 H224 V184" />
          <path d="M84 184 V162 H106 V184" />
          <path d="M188 184 V162 H208 V184" />

          {/* Industrial tower crane */}
          <path d="M292 184 V56 M304 184 V56 M292 56 H416 M292 56 H262" />
          <path d="M292 78 L304 66 M292 98 L304 86 M292 118 L304 106 M292 138 L304 126 M292 158 L304 146" />
          <path d="M304 56 L274 72 M304 56 L360 72" />

          {/* Central boiler drum / mechanical plant */}
          <path d="M476 184 V124 H580 V184" />
          <path d="M500 124 V104 H556 V124" />
          <path d="M498 148 H558 M498 164 H558" />

          {/* Modern corporate tower */}
          <path d="M904 184 V84 L968 68 V184" />
          <path d="M920 104 H952 M920 122 H952 M920 140 H952 M920 158 H952" />

          {/* Hospitality / office complex */}
          <path d="M1020 184 V108 H1118 V184" />
          <path d="M1038 128 H1054 M1068 128 H1084 M1038 148 H1054 M1068 148 H1084" />
          <path d="M1060 184 V164 H1080 V184" />

          {/* Logistics warehouse & residential block */}
          <path d="M1178 184 V134 L1244 114 L1310 134 V184" />
          <path d="M1214 184 V152 H1274 V184 M1244 152 V184" />
          <path d="M1344 184 V118 H1398 V184" />
        </g>

        {/* Swaying crane hook */}
        <g className="art-crane-hook">
          <line
            x1="356"
            y1="56"
            x2="356"
            y2="112"
            stroke="#e3bf55"
            strokeWidth="1.2"
          />
          <rect
            x="342"
            y="112"
            width="28"
            height="14"
            stroke="#e3bf55"
            strokeWidth="1.2"
            fill="rgba(212,168,42,0.18)"
          />
        </g>

        {/* Rotating industrial gear */}
        <g className="art-gear" stroke="#d4a82a" strokeWidth="1.4">
          <circle cx="760" cy="148" r="20" fill="rgba(27,54,104,0.4)" />
          <circle cx="760" cy="148" r="8" />
          <path d="M760 120 V128 M760 168 V176 M732 148 H740 M780 148 H788" />
          <path d="M740 128 L746 134 M774 162 L780 168 M780 128 L774 134 M746 162 L740 168" />
        </g>

        {/* Animated human workforce silhouettes actively working (infinite loop) */}
        {/* Worker 1: Industrial engineer tightening with wrench */}
        <g className="art-worker" fill="#d4a82a" opacity="0.94">
          <path d="M418 136 Q424 128 430 136 Z" fill="#f7f8fa" />
          <circle cx="424" cy="141" r="5" />
          <path d="M416 148 H432 L434 166 H429 V184 H425 V167 H423 V184 H419 V166 H414 Z" />
          <path d="M414 150 L408 161" stroke="#d4a82a" strokeWidth="3" strokeLinecap="round" />
          <g className="art-arm-wrench">
            <path d="M432 150 L444 146" stroke="#d4a82a" strokeWidth="3" strokeLinecap="round" />
            <line x1="444" y1="146" x2="452" y2="141" stroke="#f7f8fa" strokeWidth="2" strokeLinecap="round" />
            <circle cx="453" cy="140" r="2.2" fill="none" stroke="#f7f8fa" strokeWidth="1.4" />
          </g>
        </g>

        {/* Worker 2: Supervisor checking clipboard */}
        <g className="art-worker is-b" fill="#f7f8fa" opacity="0.9">
          <circle cx="646" cy="140" r="5" />
          <path d="M638 147 H654 L656 167 H651 V184 H647 V167 H645 V184 H641 V167 H636 Z" />
          <g className="art-arm-check">
            <path d="M653 151 L661 154" stroke="#f7f8fa" strokeWidth="2.6" strokeLinecap="round" />
            <rect x="658" y="148" width="7" height="10" rx="1" fill="#d4a82a" />
          </g>
        </g>

        {/* Worker 3: Housekeeping specialist sweeping floor continuously */}
        <g className="art-worker is-c" fill="#d4a82a" opacity="0.92">
          <circle cx="842" cy="141" r="5" />
          <path d="M835 148 H849 L852 167 H847 V184 H843 V167 H841 V184 H837 V167 H832 Z" />
          <g className="art-mop-sweep">
            <path d="M849 150 L856 158" stroke="#d4a82a" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="851" y1="150" x2="862" y2="183" stroke="#f7f8fa" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="857" y1="183" x2="869" y2="183" stroke="#d4a82a" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        {/* Worker 4: Security guard patrolling continuously */}
        <g className="art-guard-patrol" fill="#f7f8fa" opacity="0.92">
          <rect x="1136" y="133" width="12" height="3.5" rx="1" fill="#d4a82a" />
          <circle cx="1142" cy="141" r="5" />
          <path d="M1134 148 H1150 L1151 167 H1147 V184 H1143 V167 H1141 V184 H1137 V167 H1133 Z" />
        </g>

        {/* Pulsing operational connection nodes */}
        <circle cx="161" cy="92" r="3.5" fill="#e3bf55" className="art-node" />
        <circle cx="528" cy="104" r="3.5" fill="#e3bf55" className="art-node is-b" />
        <circle cx="968" cy="68" r="3.5" fill="#e3bf55" className="art-node is-c" />
        <circle cx="1244" cy="114" r="3.5" fill="#e3bf55" className="art-node" />
      </svg>
    </div>
  );
}
