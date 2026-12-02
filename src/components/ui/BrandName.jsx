export default function BrandName({ variant = 'dark', size = 'md', className = '' }) {
  const isDark = variant === 'dark'

  const sizeStyles = {
    sm: {
      main: 'text-xs sm:text-sm',
      tag: 'text-[10px] sm:text-[11px] px-1.5 py-0.5',
      gap: 'gap-1'
    },
    md: {
      main: 'text-[1em]',
      tag: 'text-[0.76em] px-2 py-0.5',
      gap: 'gap-1.5'
    },
    lg: {
      main: 'text-[1em]',
      tag: 'text-[0.52em] px-2.5 py-1 align-middle',
      gap: 'gap-2'
    }
  }[size] || {
    main: 'text-[1em]',
    tag: 'text-[0.76em] px-2 py-0.5',
    gap: 'gap-1.5'
  }

  return (
    <span
      className={`inline-flex items-center flex-wrap ${sizeStyles.gap} font-['Outfit',sans-serif] leading-tight ${className}`}
    >
      <span
        className={`font-extrabold tracking-tight ${sizeStyles.main} ${
          isDark ? 'text-white' : 'text-[#04140D]'
        }`}
      >
        DigiCampus{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA000] via-[#FF7A00] to-[#FF5500]">
          Pro
        </span>
      </span>

      <a
        href="https://digicoders.in/"
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        title="Visit DigiCoders Official Website"
        className={`inline-flex items-center rounded-md font-bold tracking-wide transition-all cursor-pointer hover:scale-105 ${sizeStyles.tag} ${
          isDark
            ? 'bg-gradient-to-r from-[#FF7A00]/20 via-amber-500/15 to-emerald-500/20 text-[#FFB347] border border-[#FF7A00]/45 shadow-[0_0_14px_rgba(255,122,0,0.22)] hover:border-[#FFA000] hover:bg-[#FF7A00]/30'
            : 'bg-gradient-to-r from-emerald-50 via-white to-orange-50 text-[#008744] border border-orange-300/90 shadow-[0_2px_10px_rgba(255,122,0,0.12)] hover:border-orange-500 hover:shadow-[0_4px_14px_rgba(255,122,0,0.22)]'
        }`}
      >
        <span className={isDark ? 'text-emerald-300 mr-1 font-semibold' : 'text-slate-600 mr-1 font-semibold'}>
          by
        </span>
        <span className={isDark ? 'text-[#FFA000] font-extrabold' : 'text-[#E65C00] font-extrabold'}>
          DigiCoders
        </span>
      </a>
    </span>
  )
}
