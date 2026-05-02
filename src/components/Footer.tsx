import Image from "next/image";
import Link from "next/link";


export default function Footer() {
  return (
    <footer className="bg-[#011116] text-white pt-16 md:pt-20 pb-10 md:pb-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between mb-8 md:mb-10 gap-8 md:gap-10">
          <div className="flex flex-col justify-between">
            <Link href="/" className="inline-block md:mb-6">
              <Image
                src="/images/Logo-white.svg"
                alt="Tovirex Logo"
                width={150}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <p className="hidden md:block text-gray-400 text-sm">
              Copyright &copy;2026 Tovirex, LTD
            </p>
          </div>

          <div className="flex flex-col md:w-[240px]">
            <h4 className="font-semibold mb-4 text-sm text-white">Company</h4>
            <div className="flex gap-6 text-gray-300 text-sm">
              <Link href="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link href="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/10 mb-8 md:mb-10"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-10">
          <div className="flex flex-col">
            <h4 className="font-semibold mb-4 text-sm text-white">Services</h4>
            <div className="flex flex-wrap gap-4 md:gap-6 text-gray-300 text-sm">
              <Link href="/services#marketing" className="hover:text-white transition-colors">Marketing Strategy</Link>
              <Link href="/services#digital" className="hover:text-white transition-colors">Digital Content</Link>
              <Link href="/services#integrated" className="hover:text-white transition-colors">Integrated Communication</Link>
              <Link href="/services#pr" className="hover:text-white transition-colors">Public Relations</Link>
            </div>
          </div>

          <div className="flex flex-col md:w-[240px]">
            <h4 className="font-medium mb-4 text-sm text-gray-400">Follow us on:</h4>
            <div className="flex items-center gap-3">
              <a href="https://www.instagram.com/tovirex?igsh=bWh5N3pzNGt5bW1p" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-md bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
                <Image src="/images/Instagram.svg" alt="Instagram" width={18} height={18} />
              </a>
              <a href="https://x.com/tovirexsocials" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-md bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="X (Twitter)">
                <Image src="/images/X.svg" alt="X" width={18} height={18} />
              </a>
              <a href="https://www.linkedin.com/company/tovirex-limited/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-md bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="LinkedIn">
                <Image src="/images/LinkedIn.svg" alt="LinkedIn" width={18} height={18} />
              </a>
              <a href="https://www.facebook.com/share/18e5pbu8oz/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-md bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook">
                <Image src="/images/Facebook.svg" alt="Facebook" width={18} height={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Copyright */}
        <div className="md:hidden mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-gray-400 text-sm">
            Copyright &copy;2026 Tovirex, LTD
          </p>
        </div>

      </div>
    </footer>
  );
}
