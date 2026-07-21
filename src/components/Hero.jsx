import { motion } from "framer-motion";
import doctorImage from "../assets/docter.png";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

function Hero() {
  return (
    <section
      className="relative overflow-hidden px-16 py-20 min-h-[85vh] bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: `url(${doctorImage})`,
      }}
      
      
    >
      <div className="max-w-2xl relative z-10 -mt-10">
        <div className="absolute bottom-0 right-0 z-20">

  

</div>

        {/* Badge */}
        <motion.span
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-blue-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium shadow-md inline-block"
        >
          + AI-Powered Healthcare Platform
        </motion.span>

      <motion.h1
  variants={fadeUp}
  initial="hidden"
  animate="visible"
  transition={{ delay: 0.2 }}
  whileHover={{ scale: 1.02 }}
  className="text-6xl font-bold text-slate-900 mt-6 mb-6 leading-tight"
>
  Your Health,
  <br />
  Our <span className="text-blue-600">Priority.</span>
</motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="text-gray-700 text-lg mb-8"
        >
          Upload prescriptions instantly, find nearby hospitals and clinics,
          and receive AI-powered healthcare guidance through
          <span className="text-blue-600 font-semibold">
            {" "}NexaCure.
          </span>
        </motion.p>

        {/* Upload Prescription Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
          whileHover={{
            y: -5,
            boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
          }}
          className="bg-white/95 rounded-xl shadow-lg p-4 mb-6 max-w-xl border border-gray-100"
        >
          <div className="border-2 border-dashed border-blue-400 rounded-xl p-2 text-center">

            <div className="text-3xl mb-2">
              📄
            </div>

            <h3 className="text-lg font-semibold text-slate-900 mb-1">
              Upload Prescription
            </h3>

            <p className="text-gray-500 text-sm mb-1">
              Drag & Drop prescription image or PDF
            </p>

            <p className="text-xs text-gray-400 mb-3">
              PNG, JPG, PDF (Max 5MB)
            </p>

            <div className="flex justify-center">
              <label className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer text-sm">
                Choose File

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="hidden"
                />
              </label>
            </div>

          </div>
        </motion.div>
        

        {/* Feature Cards */}
        <div className="flex gap-4 flex-wrap">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8 }}
            whileHover={{ y: -8 }}
            className="bg-white px-5 py-4 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="text-2xl mb-2">🔒</div>

            <h4 className="font-semibold">
              Secure & Private
            </h4>

            <p className="text-sm text-gray-500">
              Protected medical data
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.0 }}
            whileHover={{ y: -8 }}
            className="bg-white px-5 py-4 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="text-2xl mb-2">🏥</div>

            <h4 className="font-semibold">
              Find Nearby
            </h4>

            <p className="text-sm text-gray-500">
              Hospitals & Clinics
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 1.2 }}
            whileHover={{ y: -8 }}
            className="bg-white px-5 py-4 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="text-2xl mb-2">🤖</div>

            <h4 className="font-semibold">
              AI Health
            </h4>

            <p className="text-sm text-gray-500">
              Smart Assistance
            </p>
          </motion.div>
          
          

        </div>

      </div>
      
    </section>
  );
}

export default Hero;
