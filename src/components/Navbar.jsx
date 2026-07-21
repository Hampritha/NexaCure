import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-12 py-4 bg-white shadow-sm sticky top-0 z-50">

      {/* Logo Section */}
      <div className="flex items-center gap-2">

        <img
          src={logo}
          alt="NexaCure Logo"
          className="w-16 h-20 object-contain"
        />

        <div>
          <h1 className="text-2xl font-bold leading-none">
            <span className="text-black">Nexa</span>
            <span className="text-blue-600">Cure</span>
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Health Assistant
          </p>
        </div>

      </div>

      {/* Navigation */}
      <ul className="flex gap-8 text-gray-700 font-medium">

        <li className="cursor-pointer hover:text-blue-600 transition duration-300">
          Home
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition duration-300">
          Upload Prescription
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition duration-300">
          Google Maps
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition duration-300">
          About Us
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition duration-300">
          Contact Us
        </li>

      </ul>

      {/* Login Button */}
      <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-300 shadow-md">
        Login / Register
      </button>

    </nav>
  );
}

export default Navbar;