import BrandName from '../components/ui/BrandName'

export default function Modules() {
  return (
    <div className="py-20 text-center max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-slate-900 font-['Outfit',sans-serif]">
        Campus ERP Modules
      </h1>
      <p className="mt-3 text-slate-600 flex items-center justify-center flex-wrap gap-1.5">
        <span>Discover end-to-end modules on</span>
        <BrandName variant="light" size="sm" />
        <span>for academic and institutional excellence.</span>
      </p>
    </div>
  )
}
