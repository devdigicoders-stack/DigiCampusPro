import BrandName from '../components/ui/BrandName'

export default function About() {
  return (
    <div className="py-20 text-center max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-slate-900 font-['Outfit',sans-serif] flex items-center justify-center flex-wrap gap-2.5">
        <span>About</span>
        <BrandName variant="light" size="lg" />
      </h1>
      <p className="mt-3 text-slate-600">
        Comprehensive Campus ERP & Academic Operating System by{' '}
        <a
          href="https://digicoders.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#008744] hover:text-[#FF7A00] font-semibold hover:underline transition-colors cursor-pointer"
        >
          DigiCoders Technologies
        </a>.
      </p>
    </div>
  )
}
