import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & Certifications */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-3xl font-bold text-red-600 inline-block mb-4">
              BAKSO <span className="text-white">UDA</span>
            </Link>
            <p className="mb-6 text-gray-400 max-w-md">
              Solusi praktis catering acara dan frozen food berkualitas untuk keluarga Anda. Lezat, higienis, dan terpercaya.
            </p>
            <div className="flex gap-4">
              <div className="bg-white/10 px-4 py-2 rounded-lg border border-gray-700 flex items-center justify-center">
                <span className="font-bold text-sm text-green-400">100% HALAL</span>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-lg border border-gray-700 flex items-center justify-center">
                <span className="font-bold text-sm text-white">PIRT Certified</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Navigasi</h3>
            <ul className="space-y-3">
              <li><Link href="/" className="hover:text-red-600 transition-colors">Home</Link></li>
              <li><Link href="#katalog" className="hover:text-red-600 transition-colors">Katalog Frozen</Link></li>
              <li><Link href="#catering" className="hover:text-red-600 transition-colors">Catering Acara</Link></li>
              <li><Link href="/about" className="hover:text-red-600 transition-colors">Tentang Kami</Link></li>
              <li><Link href="#faq" className="hover:text-red-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Hubungi Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-red-600 mr-3 mt-0.5 shrink-0" />
                <span>Jl. Kuliner Lezat No. 123, Jakarta Selatan, 12345</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-red-600 mr-3 shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-red-600 mr-3 shrink-0" />
                <span>halo@baksouda.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} BAKSO UDA. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/6281234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-110 z-50 flex items-center justify-center group"
        aria-label="Chat di WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out font-medium">
          Hubungi Kami
        </span>
      </a>
    </footer>
  );
}
