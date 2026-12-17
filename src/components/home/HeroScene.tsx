import { techLogos, type TechLogoKey } from "@/components/techLogos";
import { Student } from "./Student";

const INK = "#14161F";

/** A technology logo in a floating white bubble. */
function LogoBubble({
  logo,
  x,
  y,
  r = 24,
  delay = 0,
}: {
  logo: TechLogoKey;
  x: number;
  y: number;
  r?: number;
  delay?: number;
}) {
  const l = techLogos[logo];
  const s = r * 1.15;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim-float" style={{ animationDelay: `${delay}s` }}>
        <circle r={r} fill="#fff" stroke={INK} strokeWidth="2.4" />
        <svg
          x={-s / 2}
          y={-s / 2}
          width={s}
          height={s}
          viewBox={l.viewBox}
          fill={l.hex}
        >
          <title>{l.label}</title>
          {l.paths.map((d) => (
            <path
              key={d.slice(0, 20)}
              d={d}
              fillRule={"fillRule" in l ? l.fillRule : undefined}
            />
          ))}
        </svg>
      </g>
    </g>
  );
}

/**
 * The hero illustration: three students building around a giant phone
 * screen, with the programme's technologies floating around them.
 */
export function HeroScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 760 440"
      className={className}
      role="img"
      aria-labelledby="hero-scene-title"
    >
      <title id="hero-scene-title">
        Students building an application together, surrounded by the
        technologies they learn: React, .NET, SQL Server, Oracle, PostgreSQL,
        Azure and Databricks.
      </title>
      <defs>
        <linearGradient id="screen-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDE7F3" />
          <stop offset=".35" stopColor="#E9E4FF" />
          <stop offset=".65" stopColor="#DDF6EE" />
          <stop offset="1" stopColor="#FFF3D6" />
        </linearGradient>
      </defs>

      {/* Slider and browser UI fragments, top left */}
      <g stroke={INK} strokeWidth="2" fill="none">
        <path d="M118 96h230" />
        <circle cx="128" cy="96" r="5" fill="#fff" />
        <circle cx="262" cy="96" r="5" fill="#fff" />
        <path d="M200 70h90" />
        <circle cx="244" cy="70" r="4" fill="#fff" />
      </g>
      <g className="anim-float" style={{ animationDelay: "0.6s" }}>
        <rect
          x="96"
          y="132"
          width="36"
          height="20"
          rx="10"
          fill="#fff"
          stroke={INK}
          strokeWidth="2.2"
        />
        <circle cx="106" cy="142" r="6" fill={INK} />
        <rect
          x="140"
          y="126"
          width="150"
          height="32"
          rx="7"
          fill="#fff"
          stroke={INK}
          strokeWidth="2.2"
        />
        {[248, 260, 272].map((cx) => (
          <circle
            key={cx}
            cx={cx}
            cy="142"
            r="4"
            fill="none"
            stroke={INK}
            strokeWidth="1.8"
          />
        ))}
        <rect x="152" y="138" width="70" height="8" rx="4" fill="#FFC62E" />
      </g>

      {/* Ground line */}
      <path
        d="M70 422h620"
        stroke={INK}
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* The giant phone screen */}
      <rect
        x="300"
        y="40"
        width="176"
        height="382"
        rx="24"
        fill="url(#screen-sheen)"
        stroke={INK}
        strokeWidth="3"
      />
      <rect x="360" y="52" width="56" height="8" rx="4" fill={INK} />
      <rect x="358" y="404" width="60" height="6" rx="3" fill={INK} />
      {/* Code on screen */}
      <g stroke={INK} strokeWidth="2.2" strokeLinecap="round">
        <path d="M322 92h46M322 104h30M322 116h52M322 128h22" />
      </g>
      <g
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M420 86l-8 7 8 7M440 86l8 7-8 7M433 82l-6 22" />
        <path d="M330 168l-7 6 7 6M346 168l7 6-7 6" />
        <path d="M440 152l-7 6 7 6M456 152l7 6-7 6M451 148l-5 20" />
      </g>
      <rect
        className="anim-blink"
        x="348"
        y="124"
        width="3"
        height="10"
        fill="#FF6B1A"
      />

      {/* Desk inside the screen */}
      <path
        d="M322 290h134"
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M340 290v60M438 290v60" stroke={INK} strokeWidth="2.6" />

      {/* Centre student with laptop */}
      <g className="anim-type">
        <Student
          pose="laptop"
          shirt="#5CC56B"
          pants="#7B8CDE"
          hair="spiky"
          glasses
          backpack={false}
          transform="translate(330 222) scale(1.18)"
        />
      </g>

      {/* Left: student pointing at the browser bar, standing on a crate */}
      <g>
        <rect
          x="70"
          y="372"
          width="56"
          height="50"
          fill="#fff"
          stroke={INK}
          strokeWidth="2.6"
        />
        <path d="M70 372l56 50M126 372l-56 50" stroke={INK} strokeWidth="2" />
        <Student
          pose="point"
          shirt="#5CC56B"
          pants="#FF8A1F"
          hair="neat"
          backpack={false}
          transform="translate(52 186) scale(1.1)"
        />
      </g>

      {/* Second left student cheering */}
      <Student
        pose="cheer"
        shirt="#29A7E1"
        pants="#F05BB5"
        hair="ponytail"
        backpack={false}
        transform="translate(168 236) scale(1.08)"
      />

      {/* Right: magnifying glass with a bug, for debugging */}
      <g className="anim-float-tilt" style={{ transformOrigin: "548px 190px" }}>
        <path
          d="M566 216l26 30"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle
          cx="540"
          cy="186"
          r="40"
          fill="#fff"
          stroke={INK}
          strokeWidth="3"
        />
        <circle cx="540" cy="186" r="32" fill="#FFF3D6" />
        <g stroke={INK} strokeWidth="2" strokeLinecap="round" fill="#fff">
          <ellipse cx="540" cy="190" rx="9" ry="12" />
          <path d="M531 184l-8-4M531 194l-8 2M549 184l8-4M549 194l8 2M536 177l-3-6M544 177l3-6" />
        </g>
      </g>
      <Student
        pose="point"
        shirt="#F05BB5"
        pants="#FFC62E"
        hair="ponytail"
        facing="left"
        backpack={false}
        transform="translate(560 228) scale(1.1)"
      />

      {/* Floating technology bubbles */}
      <LogoBubble logo="react" x={262} y={196} delay={0} />
      <LogoBubble logo="dotnet" x={512} y={62} delay={0.8} />
      <LogoBubble logo="sqlserver" x={648} y={118} delay={1.6} r={22} />
      <LogoBubble logo="azure" x={712} y={370} delay={0.4} r={22} />
      <LogoBubble logo="postgresql" x={708} y={206} delay={1.2} r={20} />
      <LogoBubble logo="databricks" x={232} y={44} delay={2} r={20} />
      <LogoBubble logo="oracle" x={496} y={316} delay={2.4} r={18} />
    </svg>
  );
}
