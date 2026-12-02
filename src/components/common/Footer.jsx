
import { Link } from 'react-router-dom'
import { Heart, Phone, Smartphone, Mail } from 'lucide-react'
import BrandName from '../ui/BrandName'
import { SOCIAL_LINKS } from '../../constants/socialLinks'

const FOOTER_CONTACTS = [
  {
    id: 'landline',
    label: '0522-4235604',
    href: 'tel:05224235604',
    type: 'landline',
    isBold: true
  },
  {
    id: 'mobile-1',
    label: '6394296293',
    href: 'tel:+916394296293',
    type: 'mobile',
    isBold: true
  },
  {
    id: 'mobile-2',
    label: '9140967607',
    href: 'tel:+919140967607',
    type: 'mobile',
    isBold: true
  },
  {
    id: 'mobile-3',
    label: '9198483820',
    href: 'tel:+919198483820',
    type: 'mobile',
    isBold: true
  },
  {
    id: 'email-1',
    label: 'info@digicampuspro.com',
    href: 'mailto:info@digicampuspro.com',
    type: 'email',
    isBold: false
  }
]

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#F0FDF4] via-white to-[#E8F5EE] text-slate-600 pt-16 pb-10 border-t border-emerald-200/80 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 5-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12">
          {/* Column 1: Logo, Description & Social Icons (3 cols) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            {/* Brand Logo */}
            <Link to="/" className="inline-block transition-transform hover:scale-105">
              <img
                src="/DigiCampus Logo.png"
                alt="DigiCampus Pro by DigiCoders Logo"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>

            {/* Highlighted Brand Callout */}
            <div className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white border border-emerald-200/90 shadow-xs">
              <BrandName variant="light" size="sm" />
            </div>

            {/* Description */}
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-sm">
              A complete ERP solution for Polytechnics, Colleges and Educational Institutes by{' '}
              <a
                href="https://digicoders.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#008744] hover:text-[#FF7A00] font-semibold hover:underline transition-colors cursor-pointer"
              >
                DigiCoders
              </a>.
            </p>

            {/* Social Media Buttons (4 Official Circular Buttons) */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shadow-xs transition-all hover:scale-110 cursor-pointer ${social.solidClasses}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 text-left">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base font-['Outfit',sans-serif] mb-3.5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-600 font-medium">
              <li>
                <a href="#home" className="hover:text-[#008744] transition-colors">Home</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Features</a>
              </li>
              <li>
                <a href="#modules" className="hover:text-[#008744] transition-colors">Modules</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#008744] transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Modules (2 cols) */}
          <div className="lg:col-span-2 text-left">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base font-['Outfit',sans-serif] mb-3.5">
              Modules
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-600 font-medium">
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Academics</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Examination</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Student Management</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Fee Management</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Placement</a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#008744] transition-colors">Library</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Support (2 cols) */}
          <div className="lg:col-span-2 text-left">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base font-['Outfit',sans-serif] mb-3.5">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-600 font-medium">
              <li>
                <a href="#contact" className="hover:text-[#008744] transition-colors">Help Center</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#008744] transition-colors">Documentation</a>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#008744] transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="hover:text-[#008744] transition-colors">Terms & Conditions</Link>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#008744] transition-colors">Contact Support</a>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact US (3 cols) */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base font-['Outfit',sans-serif]">
              Contact US
            </h4>
            <div className="w-10 h-[3px] bg-[#008744] rounded-full mt-1.5 mb-4" />

            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-600">
              {FOOTER_CONTACTS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`inline-flex items-center gap-2.5 hover:text-[#008744] transition-colors cursor-pointer group ${
                      item.isBold ? 'font-bold text-slate-700' : 'font-medium text-slate-600'
                    }`}
                  >
                    {item.type === 'landline' && (
                      <Phone className="w-4 h-4 text-[#008744] fill-[#008744]/15 shrink-0 transition-transform group-hover:scale-110" />
                    )}
                    {item.type === 'mobile' && (
                      <Smartphone className="w-4 h-4 text-[#008744] shrink-0 transition-transform group-hover:scale-110" />
                    )}
                    {item.type === 'email' && (
                      <Mail className="w-4 h-4 text-[#008744] shrink-0 transition-transform group-hover:scale-110" />
                    )}
                    <span className="break-all sm:break-normal">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Love Note Row */}
        <div className="pt-6 border-t border-emerald-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p className="flex items-center flex-wrap gap-1.5 justify-center sm:justify-start">
            <span>© {new Date().getFullYear()}</span>
            <BrandName variant="light" size="sm" />
            <span>. All rights reserved.</span>
          </p>
          <p className="flex items-center gap-1.5 font-medium">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by <a href="https://digicoders.in/" target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-slate-900 hover:underline hover:decoration-[#008744] text-[#008744] font-bold cursor-pointer">Team Digicoders</a></span>
          </p>
        </div>
      </div>
    </footer>
  )
}
