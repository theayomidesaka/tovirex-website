import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-[1.875rem] z-50 max-w-7xl mx-auto w-[95%] mt-[1.875rem] bg-white rounded-[62.4375rem] shadow-sm border border-gray-100">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-bold text-2xl tracking-tighter text-black flex items-baseline">
              <img src="/images/Logo.svg" alt="Tovirex Logo" className="h-8 w-auto" />
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-10">
            <Link href="/services" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Our Services
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              About Us
            </Link>
            <Link href="/portfolio" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Portfolio
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="flex items-center">
            <Link
              href="/contact"
              className="bg-tovirex-cyan hover:bg-tovirex-cyan-dark text-black font-semibold text-sm px-6 py-2.5 rounded-full transition-colors"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
