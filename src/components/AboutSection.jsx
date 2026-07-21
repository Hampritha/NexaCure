function AboutSection() {
  return (
    <section className="relative py-28 px-16 overflow-hidden bg-linear-to-br from-[#eef8ff] via-white to-[#e6f9ff]">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-[120px] opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 rounded-full blur-[120px] opacity-30"></div>

      <div className="relative z-10 flex gap-10 items-start">

        {/* About Section */}
        <div className="w-[65%]">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
            About NexaCure
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mt-6 mb-6">
            Transforming Healthcare Through
            <span className="text-blue-600"> Artificial Intelligence</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            NexaCure is an AI-powered prescription intelligence platform
            designed to help patients understand prescriptions, access
            medicine information, locate nearby healthcare facilities,
            and receive healthcare assistance through artificial intelligence.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            Our mission is to simplify healthcare information and make
            medical guidance more accessible, understandable, and
            patient-friendly for everyone.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-5">

            <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                📄 Prescription OCR
              </h3>

              <p className="text-gray-500 text-sm">
                Extract and understand prescription information instantly.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                💊 Medicine Information
              </h3>

              <p className="text-gray-500 text-sm">
                Learn medicine usage, dosage, and details easily.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                🏥 Healthcare Locator
              </h3>

              <p className="text-gray-500 text-sm">
                Find hospitals and clinics near your location.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="font-semibold text-blue-600 mb-2">
                🤖 AI Assistant
              </h3>

              <p className="text-gray-500 text-sm">
                Get healthcare guidance powered by AI.
              </p>
            </div>

          </div>

        </div>

        {/* Contact Card */}
        <div className="w-[35%]">

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100">

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              Contact Support 
            </span>

            <h3 className="text-3xl font-bold text-slate-900 mt-6 mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Email Support
                </p>

                <p className="font-medium text-slate-900">
                  📧 nexacure.project@gmail.com
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Location
                </p>

                <p className="font-medium text-slate-900">
                  📍 Davangere, Karnataka, India
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">
                  Platform
                </p>

                <p className="font-medium text-slate-900">
                  🤖 AI-Powered Healthcare Platform
                </p>
              </div>

            </div>

            <button className="w-full mt-8 bg-blue-600 text-white py-4 rounded-2xl hover:bg-blue-700 transition">
              Contact Support
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;