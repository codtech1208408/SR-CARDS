const THEMES = {
  'svg-01': {
    bgStart: '#e9f8ff',
    primary: '#0B9FD8',
    primaryDark: '#0369A1',
    pillBg: '#0B9FD8',
    nameColor: '#0369A1',
    footerBg: '#0B9FD8',
  },
  'svg-02': {
    bgStart: '#f6efff',
    primary: '#7C3AED',
    primaryDark: '#5B21B6',
    pillBg: '#7C3AED',
    nameColor: '#5B21B6',
    footerBg: '#6D28D9',
  },
  'svg-03': {
    bgStart: '#f5f7f8',
    primary: '#374151',
    primaryDark: '#1F2937',
    pillBg: '#374151',
    nameColor: '#1F2937',
    footerBg: '#374151',
  },
  'svg-04': {
    bgStart: '#fff4f6',
    primary: '#881337',
    primaryDark: '#6B0F2B',
    pillBg: '#881337',
    nameColor: '#881337',
    footerBg: '#881337',
  },
  'svg-05': {
    bgStart: '#ffffff',
    primary: '#0022CC',
    primaryDark: '#001899',
    pillBg: '#0022CC',
    nameColor: '#DC2626',
    footerBg: '#0022CC',
  },
  'svg-06': {
    bgStart: '#ffffff',
    primary: '#0022CC',
    primaryDark: '#001899',
    pillBg: '#0022CC',
    nameColor: '#DC2626',
    footerBg: '#0022CC',
  },
};

export default function SvgTemplateCard({ template, cardData, compact = false }) {
  const theme = THEMES[template?.svgTemplateId] || THEMES['svg-01'];
  const primary = template?.accent || template?.accentColor || theme.primary;
  const orgName = template?.orgName || 'GLOBAL INDIAN PUBLIC SCHOOL';
  const subOrg = template?.subOrg || '';
  const name = cardData?.fullName || 'Student / Member Name';
  const photo = cardData?.photo || null;
  const logo = template?.logo || null;
  const signature = cardData?.signature || template?.signature || null;
  const signatureLabel = template?.signatureLabel || 'Principal';
  const address = cardData?.address || 'Residential Address';

  const rows = [
    ['Father', cardData?.father || '—'],
    ['Class', cardData?.classOrDesig || '—'],
    ['Section', cardData?.section || '—'],
    ['Roll No.', cardData?.idNumber || '—'],
    ['Contact', cardData?.phone || '—'],
    ['Blood Grp', cardData?.bloodGroup || '—'],
  ];

  const isVertical = (template?.orientation || 'Horizontal') === 'Vertical';
  const bgColor = template?.bgColor || '#ffffff';

  if (isVertical) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none ${
          compact ? 'w-[91px] h-[144px]' : 'w-[216px] h-[342px]'
        }`}
      >
        <svg viewBox="0 0 630 1000" className="h-full w-full block">
          <rect width="630" height="1000" rx="28" fill={bgColor} />
          <rect x="0" y="0" width="630" height="210" fill={primary} />
          <rect x="0" y="885" width="630" height="115" fill={primary} />

          {/* Logo */}
          <circle cx="95" cy="105" r="62" fill="#ffffff" />
          {logo ? (
            <image href={logo} x="42" y="52" width="106" height="106" preserveAspectRatio="xMidYMid meet" />
          ) : (
            <text x="95" y="114" textAnchor="middle" fontSize="22" fontWeight="700" fill={primary}>
              LOGO
            </text>
          )}

          {/* Header */}
          <text x="390" y="84" textAnchor="middle" fontSize="28" fontWeight="800" fill="#ffffff">
            {orgName}
          </text>
          {subOrg && (
            <text x="390" y="130" textAnchor="middle" fontSize="17" fontWeight="700" fill="#ffffff" opacity="0.95">
              {subOrg}
            </text>
          )}

          {/* Identity Card Pill */}
          <rect x="200" y="232" width="230" height="38" rx="8" fill={primary} />
          <text x="315" y="258" textAnchor="middle" fontSize="20" fontWeight="800" fill="#ffffff">
            IDENTITY CARD
          </text>

          {/* Photo Box */}
          <rect x="205" y="292" width="220" height="250" rx="16" fill="#f8fafc" stroke={primary} strokeWidth="4" />
          {photo ? (
            <image href={photo} x="209" y="296" width="212" height="242" preserveAspectRatio="xMidYMid slice" />
          ) : (
            <text x="315" y="425" textAnchor="middle" fontSize="24" fontWeight="700" fill="#94a3b8">
              PHOTO
            </text>
          )}

          {/* Student Name */}
          <text x="315" y="586" textAnchor="middle" fontSize="28" fontWeight="800" fill={template?.nameColor || theme.nameColor}>
            {name}
          </text>

          {/* Details */}
          {rows.map(([label, val], idx) => (
            <g key={label} transform={`translate(56, ${632 + idx * 36})`}>
              <text x="0" y="0" fontSize="20" fontWeight="700" fill="#334155">
                {label}
              </text>
              <text x="160" y="0" fontSize="20" fontWeight="700" fill="#334155">
                :
              </text>
              <text x="184" y="0" fontSize="20" fontWeight="700" fill={template?.textColor || '#0f172a'}>
                {val}
              </text>
            </g>
          ))}

          {/* Signature */}
          {signature && (
            <image href={signature} x="430" y="805" width="150" height="50" preserveAspectRatio="xMidYMid meet" />
          )}
          <text x="505" y="870" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1e293b">
            {signatureLabel}
          </text>

          {/* Footer Address */}
          <text x="315" y="950" textAnchor="middle" fontSize="19" fontWeight="700" fill="#ffffff">
            {address}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-md select-none ${
        compact ? 'w-[144px] h-[91px]' : 'w-[300px] h-[190px]'
      }`}
    >
      <svg viewBox="0 0 1000 630" className="h-full w-full block">
        <defs>
          <linearGradient id={`bg-${template?.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={theme.bgStart} />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <rect width="1000" height="630" rx="28" fill={`url(#bg-${template?.id})`} />
        <path d="M0,0 H1000 V155 Q720,210 420,165 T0,185 Z" fill={primary} />
        <path d="M0,565 Q300,530 620,575 T1000,550 V630 H0 Z" fill={primary} />

        {/* Logo */}
        <rect x="38" y="24" width="110" height="110" rx="18" fill="#ffffff" />
        {logo ? (
          <image href={logo} x="44" y="30" width="98" height="98" preserveAspectRatio="xMidYMid meet" />
        ) : (
          <text x="93" y="88" textAnchor="middle" fontSize="22" fontWeight="700" fill={primary}>
            LOGO
          </text>
        )}

        {/* Header Text */}
        <text x="560" y="74" textAnchor="middle" fontSize="34" fontWeight="800" fill="#ffffff">
          {orgName}
        </text>
        {subOrg && (
          <text x="560" y="114" textAnchor="middle" fontSize="20" fontWeight="600" fill="#ffffff" opacity="0.92">
            {subOrg}
          </text>
        )}

        {/* Identity Card Pill */}
        <rect x="420" y="178" width="280" height="42" rx="21" fill={primary} />
        <text x="560" y="206" textAnchor="middle" fontSize="21" fontWeight="800" fill="#ffffff">
          IDENTITY CARD
        </text>

        {/* Photo Box */}
        <rect x="52" y="210" width="215" height="255" rx="16" fill="#f8fafc" stroke={primary} strokeWidth="5" />
        {photo ? (
          <image href={photo} x="57" y="215" width="205" height="245" preserveAspectRatio="xMidYMid slice" />
        ) : (
          <text x="160" y="345" textAnchor="middle" fontSize="24" fontWeight="700" fill="#94a3b8">
            PHOTO
          </text>
        )}

        {/* Student Name */}
        <text x="310" y="258" fontSize="30" fontWeight="800" fill={template?.nameColor || theme.nameColor}>
          {name}
        </text>

        {/* Details */}
        {rows.map(([label, val], idx) => (
          <g key={label} transform={`translate(310, ${298 + idx * 38})`}>
            <text x="0" y="0" fontSize="21" fontWeight="700" fill="#475569">
              {label}
            </text>
            <text x="145" y="0" fontSize="21" fontWeight="700" fill="#475569">
              :
            </text>
            <text x="168" y="0" fontSize="21" fontWeight="700" fill={template?.textColor || '#0f172a'}>
              {val}
            </text>
          </g>
        ))}

        {/* Barcode */}
        <g transform="translate(52, 488)">
          <rect width="215" height="44" rx="6" fill="#ffffff" />
          {[10, 20, 34, 44, 58, 70, 82, 96, 108, 122, 134, 148, 160, 174, 186, 198].map((bx, i) => (
            <rect key={bx} x={bx} y="6" width={i % 3 === 0 ? 6 : 3} height="32" fill="#111827" />
          ))}
        </g>

        {/* Signature */}
        {signature && (
          <image href={signature} x="795" y="468" width="150" height="54" preserveAspectRatio="xMidYMid meet" />
        )}
        <text x="870" y="540" textAnchor="middle" fontSize="18" fontWeight="700" fill="#334155">
          {signatureLabel}
        </text>

        {/* Footer Address */}
        <text x="500" y="608" textAnchor="middle" fontSize="20" fontWeight="700" fill="#ffffff">
          {address}
        </text>
      </svg>
    </div>
  );
}
