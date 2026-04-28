import { logout } from "@/app/actions/auth";
import Link from "next/link";

import Image from "next/image";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <nav className="bg-[#011116] border-b border-gray-800 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex-shrink-0 flex items-center">
                <Link href="/admin" className="flex items-center gap-3 text-white font-bold text-xl tracking-tighter">
                  <Image src="/icon.svg" alt="Tovirex Logo" width={120} height={32} className="brightness-0 invert" />
                  Tovirex Admin
                </Link>
              </div>
              <div className="hidden sm:flex sm:space-x-8">
                <Link
                  href="/admin"
                  className="border-[#00CCFF] text-white inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                >
                  Inquiries
                </Link>
              </div>
            </div>
            <div className="flex items-center">
              <form action={logout}>
                <button
                  type="submit"
                  className="text-gray-300 hover:text-white hover:bg-gray-800 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Log out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
