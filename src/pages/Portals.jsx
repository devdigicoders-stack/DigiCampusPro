import { PORTAL_LINKS } from '../constants/portalLinks'
import BrandName from '../components/ui/BrandName'

export default function Portals() {
  return (
    <div className="py-20 max-w-5xl mx-auto px-4">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 font-['Outfit',sans-serif]">
          Institutional Portals Gateway
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 flex items-center justify-center flex-wrap gap-1.5">
          <span>Access role-specific portals of</span>
          <BrandName variant="light" size="sm" />
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTAL_LINKS.map((portal) => (
          <div key={portal.id} className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all shadow-sm">
            <span className="text-xs font-bold text-[#008744] uppercase tracking-wider">{portal.badge}</span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{portal.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{portal.description}</p>
            <a
              href={portal.url}
              className="inline-block mt-4 text-sm font-semibold text-[#008744] hover:text-[#007338] transition-colors"
            >
              Open Gateway →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
