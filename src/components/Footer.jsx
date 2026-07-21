function Footer() {
  return (
    <footer className="bg-slate-900 text-white px-16 py-12">

      <div className="flex flex-col md:flex-row justify-between gap-12">

        {/* Brand */}
        <div className="max-w-md">

          <h2 className="text-3xl font-bold mb-4">
            Nexa<span className="text-blue-400">Cure</span>
          </h2>

          <p className="text-slate-300 leading-relaxed">
            AI-Powered Prescription Intelligence Platform designed
            to help patients understand prescriptions, access
            medicine information, locate nearby healthcare facilities,
            and receive healthcare assistance through artificial intelligence.
          </p>

        </div>

        {/* Quick Links */}
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-slate-300">

            <li className="hover:text-blue-400 cursor-pointer transition">
              Home
            </li>

            <li className="hover:text-blue-400 cursor-pointer transition">
              Healthcare Locator
            </li>

            <li className="hover:text-blue-400 cursor-pointer transition">
              About NexaCure
            </li>

            <li className="hover:text-blue-400 cursor-pointer transition">
              Contact Support
            </li>

          </ul>

        </div>

        {/* Contact */}
        <div>

          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <div className="space-y-3 text-slate-300">

            <p>
              📧 nexacure.com@gmail.com
            </p>

            <p>
              📍 Davangere, Karnataka, India
            </p>

            <p>
              🤖 AI-Powered Healthcare Platform 
            </p>

          </div>

        </div>

      </div>

      <div className="border-t border-slate-700 mt-10 pt-6 text-center text-slate-400">

        © 2026 NexaCure • Academic Major Project • All Rights Reserved

      </div>

    </footer>
  );
}

export default Footer;