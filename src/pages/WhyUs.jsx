import BrandName from '../components/ui/BrandName'

export default function WhyUs() {
  return (
    <div className="py-20 text-center max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-slate-900 font-['Outfit',sans-serif] flex items-center justify-center flex-wrap gap-2.5">
        <span>Why Choose</span>
        <BrandName variant="light" size="lg" />
        <span>?</span>
      </h1>
      <p className="mt-3 text-slate-600">
        Engineered for next-generation universities, polytechnics, and schools.
      </p>
    </div>
  )
}
