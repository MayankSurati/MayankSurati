// Crisp vector architecture illustrations for backend & integration projects.
const bgMap = {
  pos: 'bg-accent/10',
  delivery: 'bg-mint/10',
  calendar: 'bg-accent/10',
  pet: 'bg-warm/10',
  queue: 'bg-surface-2/80',
}

export default function ProjectArt({ variant = 'pos' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-44 w-full overflow-hidden rounded-xl border border-line transition duration-300 group-hover:scale-[1.015] ${bgMap[variant] || 'bg-surface-2'}`}
    >
      {variant === 'pos' && (
        <svg viewBox="0 0 640 220" className="h-full w-full" role="presentation">
          <rect x="30" y="24" width="580" height="172" rx="14" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
          <circle cx="52" cy="44" r="5" fill="var(--accent)" />
          <circle cx="68" cy="44" r="5" fill="var(--warm)" />
          <circle cx="84" cy="44" r="5" fill="var(--mint)" />
          <rect x="48" y="64" width="250" height="110" rx="9" fill="var(--surface-2)" />
          <rect x="64" y="80" width="42" height="42" rx="8" fill="var(--bg)" stroke="var(--line)" />
          <path d="M75 101h20M85 91v20" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
          <rect x="119" y="83" width="104" height="7" rx="3.5" fill="var(--ink)" opacity="0.7" />
          <rect x="119" y="98" width="72" height="5" rx="2.5" fill="var(--muted)" opacity="0.6" />
          <rect x="119" y="113" width="56" height="17" rx="8" fill="var(--mint)" />
          <rect x="64" y="144" width="190" height="5" rx="2.5" fill="var(--ink)" opacity="0.18" />
          <path className="art-route" d="M300 118h46" />
          <circle className="art-pulse" cx="323" cy="118" r="7" fill="var(--accent)" />
          <rect x="350" y="64" width="242" height="110" rx="9" fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
          <text x="368" y="87" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--muted)">
            ORDER TOTAL
          </text>
          <text x="368" y="114" fontSize="21" fontWeight="700" fontFamily="Sora, sans-serif" fill="var(--ink)">
            AED 128.50
          </text>
          <rect x="368" y="128" width="98" height="24" rx="6" fill="var(--surface-2)" />
          <text x="380" y="144" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--ink)">
            SYNCED
          </text>
          <circle cx="452" cy="140" r="4" fill="var(--mint)" />
        </svg>
      )}

      {variant === 'delivery' && (
        <svg viewBox="0 0 640 220" className="h-full w-full" role="presentation">
          <path
            d="M22 46h596M22 91h596M22 136h596M22 181h596M85 20v180M155 20v180M225 20v180M295 20v180M365 20v180M435 20v180"
            stroke="var(--line)"
            strokeWidth="1"
            opacity="0.6"
          />
          <path className="art-route" d="M112 144c46-4 49-70 108-66s72 57 128 40 77-59 132-37" />
          <circle cx="113" cy="144" r="17" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
          <circle cx="113" cy="144" r="6" fill="var(--mint)" />
          <circle cx="348" cy="118" r="17" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
          <circle cx="348" cy="118" r="6" fill="var(--accent)" />
          <circle className="art-pulse" cx="480" cy="81" r="20" fill="var(--surface)" stroke="var(--mint)" strokeWidth="2" />
          <path d="M474 81l5 5 9-11" fill="none" stroke="var(--mint)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="446" y="140" width="154" height="55" rx="9" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
          <rect x="460" y="153" width="27" height="27" rx="7" fill="var(--mint)" />
          <path d="M467 166h13M473.5 159.5v13" stroke="var(--on-accent)" strokeWidth="2" strokeLinecap="round" />
          <rect x="496" y="154" width="83" height="6" rx="3" fill="var(--ink)" opacity="0.7" />
          <rect x="496" y="167" width="58" height="5" rx="2.5" fill="var(--muted)" opacity="0.6" />
          <rect x="558" y="168" width="25" height="6" rx="3" fill="var(--warm)" />
        </svg>
      )}

      {variant === 'calendar' && (
        <svg viewBox="0 0 640 220" className="h-full w-full" role="presentation">
          <rect x="92" y="20" width="456" height="180" rx="13" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
          <path d="M92 33a13 13 0 0 1 13-13h430a13 13 0 0 1 13 13v31H92V33Z" fill="var(--accent)" />
          <circle cx="117" cy="42" r="5" fill="var(--on-accent)" opacity="0.85" />
          <rect x="134" y="38" width="102" height="7" rx="3.5" fill="var(--on-accent)" opacity="0.85" />
          <text x="116" y="87" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="var(--ink)">MON, 18</text>
          <text x="226" y="87" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="var(--ink)">TUE, 19</text>
          <text x="336" y="87" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="var(--ink)">WED, 20</text>
          <text x="446" y="87" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="var(--ink)">THU, 21</text>
          <rect x="112" y="99" width="90" height="29" rx="6" fill="var(--surface-2)" />
          <rect x="222" y="99" width="90" height="29" rx="6" fill="var(--surface-2)" />
          <rect x="332" y="99" width="90" height="29" rx="6" fill="var(--accent)" />
          <rect x="442" y="99" width="90" height="29" rx="6" fill="var(--surface-2)" />
          <rect x="112" y="139" width="90" height="29" rx="6" fill="var(--surface-2)" />
          <rect x="222" y="139" width="90" height="29" rx="6" fill="var(--mint)" />
          <rect x="332" y="139" width="90" height="29" rx="6" fill="var(--surface-2)" />
          <rect x="442" y="139" width="90" height="29" rx="6" fill="var(--warm)" />
          <text x="344" y="117" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="var(--on-accent)">10:30 booked</text>
        </svg>
      )}

      {variant === 'pet' && (
        <svg viewBox="0 0 640 220" className="h-full w-full" role="presentation">
          <rect x="76" y="22" width="488" height="176" rx="14" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
          <rect x="94" y="40" width="146" height="140" rx="10" fill="var(--surface-2)" />
          <circle cx="167" cy="105" r="42" fill="var(--warm)" opacity="0.2" />
          <ellipse cx="167" cy="117" rx="16" ry="13" fill="var(--warm)" />
          <ellipse cx="147" cy="96" rx="8" ry="10" transform="rotate(-25 147 96)" fill="var(--warm)" />
          <ellipse cx="162" cy="88" rx="8" ry="10" fill="var(--warm)" />
          <ellipse cx="177" cy="89" rx="8" ry="10" fill="var(--warm)" />
          <ellipse cx="190" cy="99" rx="8" ry="10" transform="rotate(25 190 99)" fill="var(--warm)" />
          <text x="122" y="164" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="var(--muted)">PET PROFILE</text>
          <rect x="258" y="40" width="288" height="64" rx="10" fill="var(--surface-2)" />
          <rect x="274" y="55" width="36" height="36" rx="9" fill="var(--mint)" />
          <path d="M283 74c2-9 13-9 16 0M291 67v14" fill="none" stroke="var(--on-accent)" strokeWidth="2" strokeLinecap="round" />
          <rect x="324" y="57" width="118" height="7" rx="3.5" fill="var(--ink)" opacity="0.7" />
          <rect x="324" y="72" width="82" height="5" rx="2.5" fill="var(--muted)" opacity="0.6" />
          <rect x="258" y="116" width="134" height="64" rx="10" fill="var(--bg)" stroke="var(--line)" />
          <rect x="402" y="116" width="144" height="64" rx="10" fill="var(--bg)" stroke="var(--line)" />
          <circle cx="281" cy="139" r="8" fill="var(--accent)" />
          <circle cx="425" cy="139" r="8" fill="var(--warm)" />
          <rect x="275" y="156" width="92" height="5" rx="2.5" fill="var(--muted)" opacity="0.6" />
          <rect x="419" y="156" width="102" height="5" rx="2.5" fill="var(--muted)" opacity="0.6" />
        </svg>
      )}

      {variant === 'queue' && (
        <svg viewBox="0 0 640 220" className="h-full w-full" role="presentation">
          <rect x="42" y="24" width="556" height="172" rx="14" fill="var(--surface)" stroke="var(--line)" strokeWidth="1.5" />
          <text x="64" y="51" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" fill="var(--muted)">QUEUE WORKER</text>
          <rect x="64" y="69" width="119" height="92" rx="9" fill="var(--accent)" />
          <text x="80" y="103" fontSize="10.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="var(--on-accent)">JOB QUEUE</text>
          <rect x="80" y="116" width="77" height="5" rx="2.5" fill="var(--on-accent)" opacity="0.45" />
          <rect x="80" y="129" width="54" height="5" rx="2.5" fill="var(--on-accent)" opacity="0.45" />
          <path className="art-route" d="M183 115h58M401 115h52" />
          <rect x="244" y="70" width="152" height="38" rx="8" fill="var(--surface-2)" />
          <circle cx="262" cy="89" r="6" fill="var(--mint)" />
          <text x="277" y="92" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--ink)">Invoice export</text>
          <rect x="244" y="119" width="152" height="38" rx="8" fill="var(--surface-2)" />
          <circle cx="262" cy="138" r="6" fill="var(--warm)" />
          <text x="277" y="141" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--ink)">Email delivery</text>
          <rect x="454" y="69" width="119" height="92" rx="9" fill="var(--bg)" stroke="var(--line)" strokeWidth="1.5" />
          <circle className="art-pulse" cx="513" cy="101" r="13" fill="var(--mint)" />
          <path d="M507 101l4 4 8-9" fill="none" stroke="var(--on-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="482" y="135" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="var(--ink)">PROCESSED</text>
        </svg>
      )}
    </div>
  )
}
