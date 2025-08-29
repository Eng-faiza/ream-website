import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Organization Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="font-bold text-xl">REAM</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Refugee Entrepreneurs Association Melkadida - Empowering refugee entrepreneurs through community support,
              resources, and opportunities in Melkadida camp.
            </p>
            <p className="text-gray-400 text-sm">
              Building bridges to economic independence and sustainable livelihoods.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-emerald-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/posts" className="text-gray-300 hover:text-emerald-400 transition-colors">
                  Latest Posts
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-300 hover:text-emerald-400 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-emerald-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-2 text-gray-300">
              <p>Melkadida Refugee Camp</p>
              <p>Dollo Ado, Ethiopia</p>
              <p className="text-emerald-400">info@ream.org</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 REAM - Refugee Entrepreneurs Association Melkadida. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
