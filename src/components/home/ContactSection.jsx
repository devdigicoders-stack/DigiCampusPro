import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Building2,
  User,
  GraduationCap,
  Sparkles,
  MessageSquare,
  ArrowRight,
  Headphones
} from 'lucide-react'
import BrandName from '../ui/BrandName'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    collegeName: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const isLocalHost = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      const envUrl = import.meta.env.VITE_API_URL
      const isEnvLocal = !envUrl || envUrl.includes('localhost') || envUrl.includes('127.0.0.1')
      const baseUrl = isLocalHost
        ? (envUrl || 'http://localhost:5003/api')
        : (!isEnvLocal ? envUrl : 'https://collegeerp.thedigicoders.com/api')

      const response = await fetch(`${baseUrl}/enquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit enquiry. Please try again.')
      }

      setIsSubmitted(true)
    } catch (err) {
      console.error('Enquiry submission error:', err)
      setErrorMessage(err.message || 'Unable to submit enquiry. Please try again or reach out on WhatsApp.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      collegeName: ''
    })
    setErrorMessage('')
    setIsSubmitted(false)
  }

  return (
    <section id="contact" className="relative bg-[#020C07] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20">
      {/* Dynamic Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[400px] bg-[#008744]/15 blur-[150px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-[#FF7A00]/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(#008744_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-white bg-gradient-to-r from-[#FFA000] via-[#FF8000] to-[#FF6000] border border-orange-400/30 backdrop-blur-md shadow-md shadow-orange-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight font-['Outfit',sans-serif] mb-4">
            Connect With Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA000] via-[#FFB347] to-[#FF7A00]">Campus Solutions Team</span>
          </h2>

          <p className="text-emerald-100/80 text-sm sm:text-base leading-relaxed font-normal">
            Ready to streamline admissions, fee collection, and academic governance with <BrandName variant="dark" size="sm" className="mx-1 align-middle" />? Reach out to schedule a live customized walkthrough or talk directly to our institutional architects.
          </p>
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Direct Info & Institutional Trust (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Information Card */}
            <div className="bg-gradient-to-b from-[#061C12] to-[#030E08] border border-emerald-900/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center justify-between pb-6 mb-6 border-b border-emerald-900/40">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white font-['Outfit',sans-serif]">
                    Institutional Helplines
                  </h3>
                  <p className="text-xs text-emerald-200/70 mt-1">Direct reach to our Lucknow tech center</p>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  <span>Available Now</span>
                </div>
              </div>

              {/* Direct Info List */}
              <div className="space-y-5 text-left">
                {/* Phone */}
                <a
                  href="tel:+91 9198483820"
                  className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 transition-all group cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FFA000] to-[#FF6000] flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-normal">Direct Call / Helpline</div>
                    <div className="text-sm sm:text-base font-semibold text-white group-hover:text-[#FFA000] transition-colors">
                      +91 9198483820
                    </div>
                    <div className="text-[11px] text-emerald-300/80 font-normal">Mon – Sat, 9:00 AM – 7:00 PM IST</div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@digicampuspro.com"
                  className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 transition-all group cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#008744] to-[#006030] flex items-center justify-center text-white shrink-0 shadow-md group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-normal">Official Mail & RFPs</div>
                    <div className="text-sm sm:text-base font-semibold text-white group-hover:text-[#FFA000] transition-colors">
                      info@digicampuspro.com
                    </div>
                    <div className="text-[11px] text-emerald-400 font-normal">Guaranteed response within 2 hours</div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 p-3.5 rounded-2xl bg-white/[0.03] border border-white/5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-[#FFA000] shrink-0 shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white flex items-center flex-wrap gap-1.5">
                      <a
                        href="https://digicoders.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FFA000] hover:underline transition-colors cursor-pointer"
                      >
                        Digicoders Technologies
                      </a>
                      <a
                        href="https://digicoders.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/15 border border-orange-400/35 text-[#FFA000] font-bold hover:bg-orange-500/30 transition-all cursor-pointer"
                      >
                        DigiCampus Pro Makers
                      </a>
                    </div>
                    <div className="text-xs text-slate-300/80 leading-relaxed mt-0.5 font-normal">
                     2nd Floor, B-36, Sector O, Near Ram Ram Bank Chauraha, Aliganj, Lucknow, Uttar Pradesh, 226021
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Action Button */}
              <div className="mt-6 pt-5 border-t border-emerald-900/40">
                <a
                  href="https://wa.me/9198483820?text=Hello%20DigiCampus%20Pro%20by%20DigiCoders%20Team,%20I%20would%20like%20to%20schedule%20a%20demo%20for%20our%20college."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#008744] via-[#00A651] to-[#008744] hover:from-[#007338] hover:to-[#008744] shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Chat on WhatsApp Instantly</span>
                  <ArrowRight className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: High-Converting Interactive Inquiry Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 text-left relative overflow-hidden">
              {/* Form Header */}
              <div className="mb-6 pb-5 border-b border-slate-100">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-[#008744] text-xs font-semibold mb-2">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>FREE INSTITUTIONAL DEMO</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Request an ERP Walkthrough
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
                  Tell us about your campus. We will customize your live walkthrough accordingly.
                </p>
              </div>

              {isSubmitted ? (
                /* Success Confirmation Card */
                <div className="py-10 sm:py-14 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-emerald-50 border-2 border-emerald-500/20 flex items-center justify-center text-[#008744] shadow-xl shadow-emerald-500/10">
                    <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
                  </div>
                  <h4 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                    Enquiry Received!
                  </h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900 font-semibold">{formData.fullName || 'Valued Educator'}</strong>. We have assigned a campus specialist from DigiCampus Pro for <strong className="text-slate-900 font-semibold">{formData.collegeName || 'your institute'}</strong>.
                  </p>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 max-w-md mx-auto text-xs text-slate-600">
                    Our team will contact you at <strong className="text-[#008744] font-semibold">{formData.phone || formData.email}</strong> within 2 business hours regarding your enquiry.
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#FFA000] via-[#FF8000] to-[#FF6000] hover:from-[#FFB020] hover:to-[#E65C00] transition-all shadow-md cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                /* The Active Form */
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Dr. Rajesh Sharma"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#008744]/30 focus:border-[#008744] transition-all bg-slate-50/50 hover:bg-white font-normal"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Official Email <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="principal@college.edu.in"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#008744]/30 focus:border-[#008744] transition-all bg-slate-50/50 hover:bg-white font-normal"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Phone Number & College Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#008744]/30 focus:border-[#008744] transition-all bg-slate-50/50 hover:bg-white font-normal"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        College / Institute Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.collegeName}
                          onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                          placeholder="e.g. National Institute of Tech"
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#008744]/30 focus:border-[#008744] transition-all bg-slate-50/50 hover:bg-white font-normal"
                        />
                      </div>
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                      <span className="font-bold">⚠️</span>
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#FFA000] via-[#FF8000] to-[#FF6000] hover:from-[#FFB020] hover:to-[#E65C00] shadow-lg shadow-orange-500/25 transition-all transform hover:scale-[1.01] active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Scheduling Your Demo...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm & Schedule Live Walkthrough</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                    <Headphones className="w-3.5 h-3.5 text-slate-400" />
                    <span>No obligation. 100% free consultation. Your data remains strictly confidential.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
