import Link from 'next/link'
import { Mail, MapPin, Globe } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                PI
              </div>
              <span className="font-bold text-lg">PROMINVEST</span>
            </div>
            <p className="text-sm opacity-90 mb-4">
              Leading innovator in industrial solutions, defense, and infrastructure development across Africa.
            </p>
            <p className="text-xs opacity-75">
              Established: January 13, 2004 | Reg. RC.502,467
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Defense & Security</li>
              <li>Construction</li>
              <li>Agriculture</li>
              <li>Oil & Gas</li>
              <li>Environmental Solutions</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <p>873, Lodigiani close, Gwarimpa district, FCT, Abuja, Nigeria</p>
              </div>
              <div className="flex gap-2">
                <Mail size={18} className="flex-shrink-0" />
                <a href="mailto:md@eforcegroup.com" className="hover:text-primary transition-colors">
                  md@prominvest.com
                </a>
              </div>
              <div className="flex gap-2">
                <Globe size={18} className="flex-shrink-0" />
                <a href="https://www.eforcegroup.com" className="hover:text-primary transition-colors">
                  www.prominvest.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-75">
            <p>&copy; {new Date().getFullYear()} PROMINVEST. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
