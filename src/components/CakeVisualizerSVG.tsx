import { COLOR_PALETTES, SPONGE_FLAVOURS } from '../config/bakery';
import type { CustomCakeConfig } from '../types/bakery';

interface CakeVisualizerSVGProps {
  config: CustomCakeConfig;
}

export function CakeVisualizerSVG({ config }: CakeVisualizerSVGProps) {
  const palette = COLOR_PALETTES.find((p) => p.id === config.paletteId) ?? COLOR_PALETTES[0];
  const flavour = SPONGE_FLAVOURS.find((f) => f.id === config.flavourId) ?? SPONGE_FLAVOURS[0];
  const isTwoTier = config.styleId === 'two-tier';
  const isBento = config.styleId === 'bento';
  const isHeart = config.styleId === 'heart';
  const isCupcakes = config.styleId === 'cupcake-box';
  const hasDrip = config.finish === 'Belgian Ganache Drip';
  const hasLambeth = config.finish === 'Piped Vintage Lambeth';
  const hasPaletteTexture = config.finish === 'Palette Knife Texture';
  const hasFlorals = config.toppings.includes('fresh-florals');
  const hasGoldLeaf = config.toppings.includes('gold-leaf');
  const hasAcrylicTopper = config.toppings.includes('acrylic-topper');
  const hasMacarons = config.toppings.includes('macarons');
  const hasBiscoff = config.toppings.includes('biscoff-crown');
  const hasPearls = config.toppings.includes('pearl-sprinkles');

  return (
    <div className="relative flex flex-col items-center justify-center rounded-2xl border border-[#EAE0D5] bg-gradient-to-b from-[#FFFDFB] to-[#F4EAE0] p-5 shadow-inner">
      {/* Dietary & Sponge Pill */}
      <div className="mb-2 flex w-full items-center justify-between text-[11px] font-semibold">
        <span className="rounded-full bg-[#3C5037]/10 px-2.5 py-1 text-[#3C5037]">{config.dietary}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[#5A4338] shadow-2xs">
          <span
            className="h-2.5 w-2.5 rounded-full border border-black/10"
            style={{ backgroundColor: flavour.spongeColor }}
          />
          {flavour.name}
        </span>
      </div>

      {/* Live SVG Cake Illustration */}
      <svg
        viewBox="0 0 360 280"
        className="h-60 w-full max-w-[340px] drop-shadow-md"
        role="img"
        aria-label="Live custom cake preview"
      >
        <defs>
          <linearGradient id="pedestalGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6DAD0" />
            <stop offset="50%" stopColor="#F6EFE8" />
            <stop offset="100%" stopColor="#D9C9BC" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E6C27A" />
            <stop offset="100%" stopColor="#B8873D" />
          </linearGradient>
        </defs>

        {/* Soft Studio Shadow */}
        <ellipse cx="180" cy="252" rx="115" ry="12" fill="#D9C7B8" opacity="0.55" />

        {/* Travertine Pedestal */}
        {!isBento && !isCupcakes && (
          <g>
            <rect x="164" y="218" width="32" height="28" rx="4" fill="url(#pedestalGrad)" />
            <ellipse cx="180" cy="247" rx="52" ry="8" fill="#DFD1C4" />
            <ellipse cx="180" cy="218" rx="118" ry="13" fill="url(#pedestalGrad)" stroke="#D4C4B7" strokeWidth="1.5" />
          </g>
        )}

        {/* VINTAGE HEART CAKE (Creme Castle Future Mrs style) */}
        {isHeart && (
          <g>
            {/* Heart side wall */}
            <path
              d="M78 136 L78 188 C78 214 140 226 180 228 C220 226 282 214 282 188 L282 136 Z"
              fill={palette.primaryHex}
              stroke={palette.secondaryHex}
              strokeWidth="1.6"
            />
            {/* Ruffle & mini piped hearts along the heart side wall */}
            <path
              d="M80 174 Q96 188 112 174 Q128 188 144 174 Q162 188 180 174 Q198 188 216 174 Q234 188 250 174 Q266 188 280 174"
              fill="none"
              stroke={palette.secondaryHex}
              strokeWidth="2.8"
              opacity="0.85"
            />
            {[108, 144, 180, 216, 252].map((hx) => (
              <path
                key={hx}
                d={`M${hx} 197 C${hx - 4} 191, ${hx - 10} 195, ${hx} 204 C${hx + 10} 195, ${hx + 4} 191, ${hx} 197 Z`}
                fill={palette.secondaryHex}
              />
            ))}
            {/* Heart Top Surface (perspective top) */}
            <path
              d="M180 156 C158 174, 78 158, 78 112 C78 82, 114 70, 146 82 C164 89, 174 100, 180 108 C186 100, 196 89, 214 82 C246 70, 282 82, 282 112 C282 158, 202 174, 180 156 Z"
              fill={palette.primaryHex}
              stroke={palette.secondaryHex}
              strokeWidth="3.5"
            />
            {/* Bold piped shell border */}
            <path
              d="M180 152 C158 168, 84 153, 84 112 C84 87, 116 76, 145 87 C163 94, 173 103, 180 111 C187 103, 197 94, 215 87 C244 76, 276 87, 276 112 C276 153, 202 168, 180 152 Z"
              fill="none"
              stroke={palette.secondaryHex}
              strokeWidth="3"
              strokeDasharray="6 4"
            />
          </g>
        )}

        {/* BENTO BOX SILHOUETTE */}
        {isBento && (
          <g>
            <rect x="78" y="198" width="204" height="44" rx="16" fill="#F2E7DB" stroke="#D5C2B0" strokeWidth="2" />
            <ellipse cx="180" cy="198" rx="98" ry="12" fill="#FAF4ED" stroke="#DFCDBE" strokeWidth="1.5" />
            <rect x="112" y="138" width="136" height="60" rx="14" fill={palette.primaryHex} stroke={palette.secondaryHex} strokeWidth="2" />
            <ellipse cx="180" cy="138" rx="68" ry="12" fill={palette.primaryHex} stroke={palette.secondaryHex} strokeWidth="1.5" />
          </g>
        )}

        {/* CUPCAKE BOX SILHOUETTE */}
        {isCupcakes && (
          <g>
            <rect x="52" y="176" width="256" height="62" rx="12" fill="#EFE4D7" stroke="#D1BEA9" strokeWidth="2" />
            {[98, 180, 262].map((cx, i) => (
              <g key={cx}>
                <polygon points={`${cx - 26},176 ${cx + 26},176 ${cx + 20},215 ${cx - 20},215`} fill="#D8BFA9" stroke="#C1A48C" strokeWidth="1.5" />
                <ellipse cx={cx} cy="166" rx="29" ry="15" fill={i % 2 === 0 ? palette.primaryHex : palette.secondaryHex} />
                <ellipse cx={cx} cy="152" rx="22" ry="12" fill={i % 2 === 0 ? palette.secondaryHex : palette.primaryHex} />
                <circle cx={cx} cy="139" r="9" fill={palette.primaryHex} />
              </g>
            ))}
          </g>
        )}

        {/* STANDARD / TWO-TIER CAKE BODY */}
        {!isBento && !isCupcakes && !isHeart && (
          <g>
            <rect
              x="92"
              y={isTwoTier ? '132' : '106'}
              width="176"
              height={isTwoTier ? '86' : '112'}
              rx="10"
              fill={palette.primaryHex}
              stroke={palette.secondaryHex}
              strokeWidth="1.5"
            />
            <ellipse
              cx="180"
              cy={isTwoTier ? '132' : '106'}
              rx="88"
              ry="12"
              fill={palette.primaryHex}
              stroke={palette.secondaryHex}
              strokeWidth="1.5"
            />

            {hasPaletteTexture && (
              <g opacity="0.55">
                <path
                  d={isTwoTier ? 'M94 176 Q140 166 180 178 T266 172' : 'M94 166 Q140 156 180 168 T266 162'}
                  fill="none"
                  stroke={palette.secondaryHex}
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <path
                  d={isTwoTier ? 'M94 196 Q145 188 185 198 T266 192' : 'M94 190 Q145 182 185 192 T266 186'}
                  fill="none"
                  stroke={palette.secondaryHex}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {hasLambeth && (
              <g fill="none" stroke={palette.secondaryHex} strokeWidth="3">
                <path d="M94 128 Q122 152 150 128 Q180 154 210 128 Q238 152 266 128" />
                <path d="M94 205 Q122 186 150 205 Q180 186 210 205 Q238 186 266 205" />
              </g>
            )}

            {isTwoTier && (
              <g>
                <rect
                  x="122"
                  y="68"
                  width="116"
                  height="64"
                  rx="9"
                  fill={palette.primaryHex}
                  stroke={palette.secondaryHex}
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="180"
                  cy="68"
                  rx="58"
                  ry="10"
                  fill={palette.primaryHex}
                  stroke={palette.secondaryHex}
                  strokeWidth="1.5"
                />
              </g>
            )}

            {hasDrip && (
              <path
                d={
                  isTwoTier
                    ? 'M122 68 L238 68 L238 86 Q230 98 224 84 Q216 108 208 82 Q198 96 190 84 Q180 112 172 82 Q162 96 152 84 Q142 104 134 84 Q128 96 122 84 Z'
                    : 'M92 106 L268 106 L268 134 Q256 154 246 132 Q232 168 220 130 Q204 152 192 130 Q180 174 166 132 Q150 156 138 130 Q122 164 110 132 Q100 148 92 132 Z'
                }
                fill="#4B2B1C"
                opacity="0.92"
              />
            )}
          </g>
        )}

        {/* Gold Leaf Accents */}
        {hasGoldLeaf && !isCupcakes && (
          <g fill="url(#goldGrad)" opacity="0.88">
            <polygon points="116,155 124,151 128,160 118,164" />
            <polygon points="236,144 246,140 249,150 239,153" />
            <polygon points="170,185 178,182 181,189 172,191" />
          </g>
        )}

        {/* Fresh Florals */}
        {hasFlorals && !isCupcakes && !isHeart && (
          <g>
            <circle cx="144" cy={isTwoTier ? 66 : isBento ? 136 : 104} r="12" fill="#D98A82" />
            <circle cx="144" cy={isTwoTier ? 66 : isBento ? 136 : 104} r="7" fill="#E8ADA7" />
            <circle cx="162" cy={isTwoTier ? 63 : isBento ? 133 : 101} r="9" fill="#F2D7D2" />
            <ellipse
              cx="132"
              cy={isTwoTier ? 72 : isBento ? 142 : 110}
              rx="9"
              ry="4"
              transform={`rotate(-25 132 ${isTwoTier ? 72 : isBento ? 142 : 110})`}
              fill="#7A8B74"
            />
          </g>
        )}

        {/* French Macarons */}
        {hasMacarons && !isCupcakes && !isHeart && (
          <g>
            <g transform={`translate(208, ${isTwoTier ? 56 : isBento ? 128 : 94})`}>
              <rect x="0" y="0" width="22" height="7" rx="3.5" fill={palette.secondaryHex} />
              <rect x="1" y="7" width="20" height="4" rx="2" fill="#FFF7EE" />
              <rect x="0" y="11" width="22" height="7" rx="3.5" fill={palette.secondaryHex} />
            </g>
          </g>
        )}

        {/* Biscoff Crown */}
        {hasBiscoff && !isCupcakes && !isHeart && (
          <g transform={`translate(185, ${isTwoTier ? 48 : isBento ? 120 : 84}) rotate(14)`}>
            <rect x="0" y="0" width="26" height="17" rx="3" fill="#B56D36" stroke="#8C4E22" strokeWidth="1.2" />
            <rect x="4" y="4" width="18" height="9" rx="1.5" fill="#C98349" />
          </g>
        )}

        {/* Pearl Sprinkles */}
        {hasPearls && !isCupcakes && (
          <g fill="#FFFDF9" stroke="#E4D7C8" strokeWidth="0.6">
            <circle cx="122" cy={isTwoTier ? 150 : isHeart ? 112 : 140} r="2.6" />
            <circle cx="152" cy={isTwoTier ? 164 : isHeart ? 102 : 158} r="2" />
            <circle cx="204" cy={isTwoTier ? 155 : isHeart ? 102 : 148} r="2.6" />
            <circle cx="238" cy={isTwoTier ? 170 : isHeart ? 112 : 166} r="2.2" />
          </g>
        )}

        {/* Gold Acrylic Topper */}
        {hasAcrylicTopper && !isCupcakes && (
          <g>
            <line
              x1="180"
              y1={isTwoTier ? 28 : isHeart ? 62 : isBento ? 98 : 66}
              x2="180"
              y2={isTwoTier ? 68 : isHeart ? 106 : isBento ? 138 : 106}
              stroke="url(#goldGrad)"
              strokeWidth="2.5"
            />
            <rect
              x="146"
              y={isTwoTier ? 12 : isHeart ? 46 : isBento ? 82 : 50}
              width="68"
              height="24"
              rx="12"
              fill="url(#goldGrad)"
              opacity="0.95"
            />
            <text
              x="180"
              y={isTwoTier ? 28 : isHeart ? 62 : isBento ? 98 : 66}
              textAnchor="middle"
              fill="#FFFDF9"
              fontSize="9"
              fontWeight="700"
              fontFamily="Georgia, serif"
            >
              Celebrate
            </text>
          </g>
        )}

        {/* Custom Piped Inscription */}
        {config.inscription.trim() && !isCupcakes && (
          <g>
            {isHeart ? (
              <text
                x="180"
                y="130"
                textAnchor="middle"
                fill={palette.secondaryHex}
                fontSize="12.5"
                fontStyle="italic"
                fontWeight="700"
                fontFamily="Georgia, serif"
              >
                {config.inscription.trim().slice(0, 24)}
              </text>
            ) : (
              <>
                <rect
                  x="118"
                  y={isTwoTier ? 160 : isBento ? 154 : 142}
                  width="124"
                  height="24"
                  rx="12"
                  fill="#FFFBF7"
                  fillOpacity="0.88"
                  stroke={palette.secondaryHex}
                  strokeWidth="1"
                />
                <text
                  x="180"
                  y={isTwoTier ? 176 : isBento ? 170 : 158}
                  textAnchor="middle"
                  fill="#2A1D17"
                  fontSize="10.5"
                  fontStyle="italic"
                  fontWeight="600"
                  fontFamily="Georgia, serif"
                >
                  {config.inscription.trim().slice(0, 22)}
                </text>
              </>
            )}
          </g>
        )}
      </svg>

      {/* Bottom Finish Pill */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-[11px] text-[#6B5449]">
        <span className="rounded-full border border-[#E2D3C5] bg-white px-2.5 py-0.5 font-medium">{palette.name}</span>
        <span className="rounded-full border border-[#E2D3C5] bg-white px-2.5 py-0.5 font-medium">{config.finish}</span>
        <span className="rounded-full border border-[#E2D3C5] bg-white px-2.5 py-0.5 font-medium">
          {config.sweetness}
        </span>
      </div>
    </div>
  );
}
