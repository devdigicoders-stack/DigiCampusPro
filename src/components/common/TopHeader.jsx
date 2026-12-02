import { GraduationCap, MapPin, Phone, ArrowRight } from 'lucide-react'
import { SOCIAL_LINKS } from '../../constants/socialLinks'

const MARQUEE_ITEMS = [
  {
    id: 'lucknow',
    type: 'location',
    title: 'Lucknow',
    subtitle: 'Aliganj, UP, India',
    iconBg: 'bg-emerald-50 border-emerald-100',
    iconColor: 'text-[#008744]',
    href: 'https://digicoders.in/'
  },
  {
    id: 'kanpur',
    type: 'location',
    title: 'Kanpur',
    subtitle: 'Yashoda Nagar, UP, India',
    iconBg: 'bg-sky-50 border-sky-100',
    iconColor: 'text-[#0077D4]',
    href: 'https://digicoders.in/'
  },
  {
    id: 'gorakhpur',
    type: 'location',
    title: 'Gorakhpur',
    subtitle: 'Gida, UP, India',
    iconBg: 'bg-sky-50 border-sky-100',
    iconColor: 'text-[#0077D4]',
    href: 'https://digicoders.in/'
  },
  {
    id: 'call-1',
    type: 'phone',
    title: 'Call Us',
    subtitle: '+91 6394296293',
    iconBg: 'bg-orange-50 border-orange-100',
    iconColor: 'text-[#FF7A00]',
    href: 'tel:+916394296293'
  },
  {
    id: 'call-2',
    type: 'phone',
    title: 'Call Us',
    subtitle: '+91 9140967607',
    iconBg: 'bg-orange-50 border-orange-100',
    iconColor: 'text-[#FF7A00]',
    href: 'tel:+919140967607'
  },
  {
    id: 'call-3',
    type: 'phone',
    title: 'Call Us',
    subtitle: '+91 9198483820',
    iconBg: 'bg-orange-50 border-orange-100',
    iconColor: 'text-[#FF7A00]',
    href: 'tel:+919198483820'
  }
]

function MarqueeTrack({ prefix }) {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => {
        const isExternal = item.href.startsWith('http')
        return (
          <div key={`${prefix}-${item.id}`} className="flex items-center shrink-0">
            <a
              href={item.href}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex items-center gap-2.5 px-4 sm:px-5 py-1 group cursor-pointer transition-opacity hover:opacity-85"
            >
              <div
                className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${item.iconBg} ${item.iconColor}`}
              >
                {item.type === 'location' ? (
                  <MapPin className="w-3.5 h-3.5" />
                ) : (
                  <Phone className="w-3.5 h-3.5" />
                )}
              </div>
              <div className="leading-tight text-left whitespace-nowrap">
                <div className="text-[11px] font-bold text-slate-800 group-hover:text-[#008744] transition-colors">
                  {item.title}
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  {item.subtitle}
                </div>
              </div>
            </a>
            <span className="h-5 w-px bg-slate-200/90 shrink-0" aria-hidden="true" />
          </div>
        )
      })}
    </div>
  )
}

export default function TopHeader() {
  return (
    <div className="w-full bg-white text-slate-800 border-b border-emerald-900/10 relative z-50">
      {/* Subtle Top Accent Line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#0077D4] via-[#008744] to-[#FF7A00]" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1.5 lg:gap-4 py-1.5 lg:py-2">
          {/* Top Row on Mobile / Left & Right Anchors on Desktop */}
          <div className="flex items-center justify-between lg:contents gap-2">
            {/* Left: Official Training Site CTA */}
            <a
              href="https://digicoders.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-medium text-slate-700 hover:text-[#0077D4] shrink-0 cursor-pointer group"
            >
              <GraduationCap className="w-4 h-4 text-[#0077D4] shrink-0" />
              <span className="whitespace-nowrap">Our Official Training Site</span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#0077D4] group-hover:text-[#008744] transition-colors whitespace-nowrap">
                Visit Now
                <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>

            {/* Right: Circular Social Media Buttons */}
            <div className="flex items-center gap-1.5 shrink-0 lg:order-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className={`w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-110 cursor-pointer ${social.outlineClasses}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Center: Continuous Smooth Marquee */}
          <div className="marquee-container relative flex-1 min-w-0 overflow-hidden border-t border-slate-100 pt-1 lg:border-t-0 lg:pt-0 lg:order-2">
            {/* Soft Left & Right Edge Fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-10 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-10 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="flex w-max animate-marquee-scroll">
              <MarqueeTrack prefix="a" />
              <MarqueeTrack prefix="b" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
