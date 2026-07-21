import mapImage from "../assets/map.png";
import robotImage from "../assets/Robot.png";
import { useState } from "react";

function MapSection() {
  const [chatOpen, setChatOpen] = useState(true);

  return (
    <section className="relative py-24 px-16 overflow-hidden bg-white">

      {/* Running Thoughts */}
      <div className="bg-linear-to-r from-blue-600 to-cyan-500 text-white py-4 rounded-2xl mb-10 overflow-hidden shadow-lg">

        <div className="whitespace-nowrap animate-[marquee_25s_linear_infinite] font-medium text-lg">

          💙 Your prescription tells a story. NexaCure helps you understand it.
          &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;

          💙 Better healthcare begins with better understanding.
          &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;

          💙 AI assisting healthcare, one prescription at a time.
          &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;

          💙 Find trusted care nearby, whenever you need it.
          &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;

          💙 Healthcare should be accessible, understandable, and available to everyone.

        </div>

      </div>

      {/* Header */}
      <div className="mb-12">

        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
          Nearby Healthcare
        </span>

        <h2 className="text-5xl font-bold text-slate-900 mt-6 mb-4">
          Find Nearby <span className="text-blue-600">Hospitals & Clinics</span>
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl">
          Discover trusted hospitals, clinics, and healthcare facilities near
          your location through NexaCure.
        </p>

      </div>

      {/* Main Layout */}
      <div className="flex gap-8 items-start">

        {/* Map Section */}
        <div className="w-[70%]">

          <div className="relative bg-white overflow-hidden border border-gray-100 h-150 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300">

            <img
              src={mapImage}
              alt="Healthcare Map"
              className="w-full h-full object-cover"
            />

            {/* Zoom Controls */}
            <div className="absolute top-5 right-5 flex flex-col gap-2">

              <button className="bg-white w-12 h-12 rounded-xl shadow-lg text-xl font-bold hover:scale-110 transition">
                +
              </button>

              <button className="bg-white w-12 h-12 rounded-xl shadow-lg text-xl font-bold hover:scale-110 transition">
                −
              </button>

            </div>

            {/* Location Marker */}
            <div className="absolute top-1/2 left-1/2 text-4xl animate-bounce">
              📍
            </div>

          </div>

        </div>

        {/* Chatbot / Robot */}
        <div className="w-[30%] -mt-8">

          {chatOpen ? (

            <div className="bg-linear-to-br from-blue-600 via-blue-500 to-cyan-400 h-155 rounded-3xl shadow-2xl overflow-hidden flex flex-col">

              {/* Header */}
              <div className="flex justify-between items-center p-5 border-b border-white/20">

                <div>
                  <h3 className="font-bold text-xl text-white">
                    🤖 NexaCure AI
                  </h3>

                  <p className="text-sm text-white/80">
                    Hey buddy! • Ready to Help
                  </p>
                </div>

                <button
                  onClick={() => setChatOpen(false)}
                  className="text-white text-xl hover:scale-110 transition"
                >
                  ✕
                </button>

              </div>

              {/* Chat Area */}
              <div className="flex-1 p-5">

                <div className="bg-white text-slate-700 p-4 rounded-2xl mb-5 shadow-md">
                  👋 Hello! How can I assist you today?
                </div>

                <div className="space-y-3">

                  <button className="w-full bg-white text-blue-600 font-semibold rounded-xl py-3 hover:scale-105 transition">
                    🏥 Nearby Hospitals
                  </button>

                  <button className="w-full bg-white text-blue-600 font-semibold rounded-xl py-3 hover:scale-105 transition">
                    🩺 Health Query
                  </button>

                  <button className="w-full bg-white text-blue-600 font-semibold rounded-xl py-3 hover:scale-105 transition">
                    💊 Medicine Information
                  </button>

                  <button className="w-full bg-white text-blue-600 font-semibold rounded-xl py-3 hover:scale-105 transition">
                    📞 Contact Support
                  </button>

                </div>

              </div>

              {/* Input */}
              <div className="p-4 bg-white">

                <div className="flex items-center gap-2">

                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
                  />

                  <button className="bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition">
                    ➤
                  </button>

                </div>

              </div>

            </div>

          ) : (

            <div className="flex items-center justify-center h-155">

              <div
                onClick={() => setChatOpen(true)}
                className="cursor-pointer relative"
              >

                <div className="absolute -top-25 left-47 bg-linear-to-r from-black-600 to-cyan-500 text-black px-5 py-3 rounded-2xl shadow-xl animate-bounce">

  🤖 Click Me! <br />
  <span className="text-xs">
    Your AI Health Assistant
  </span>

</div>

                <img
  src={robotImage}
  alt="NexaCure Robot"
  className="w-[0 px] max-w-none robot-float hover:scale-110 transition duration-300"
/>

              </div>

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default MapSection;