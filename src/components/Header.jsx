import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-700 font-bold"
      : "text-black-700 hover:text-orange-700";

  return (
    <header className="shadow sticky z-50 top-0 bg-white pt-4">
      <nav className="px-4 lg:px-6 py-3">
        <div className="flex justify-between items-center max-w-screen-xl mx-auto">

          <Link to="/" className="flex items-center">
            <img
              src="https://cdn.vectorstock.com/i/500p/01/62/software-developer-cartoon-vector-58780162.jpg"
              className="h-12"
              alt="Logo"
            />
            <h1 className="text-4xl font-bold text-blue-700">Coder</h1>
          </Link>

          <button
            className="lg:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

          <div
            className={`${
              open ? "block" : "hidden"
            } lg:flex lg:items-center lg:space-x-8`}
          >
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>

            <Link
              to="/login"
              className="block mt-2 lg:mt-0 text-gray-700 hover:text-orange-700"
            >
              Log in
            </Link>

            <Link
              to="/get-started"
              className="block mt-2 lg:mt-0 text-white bg-orange-700 px-4 py-2 rounded-lg"
            >
              Get started
            </Link>
          </div>

        </div>
      </nav>
    </header>
  );
}
