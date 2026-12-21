import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#FFF3E6] text-gray-900"
    >
      <div className="flex justify-between items-center bg-[#FFF3E6] text-gray-900 p-4">
        <h1 className="text-3xl">SAVORA</h1>

        <input
          type="text"
          placeholder="Search resturants, cuisines"
          className="hidden h-12 w-80 rounded border px-3 lg:block"
        />

        <ul className="hidden space-x-4 text-lg font-semibold text-[#381932] md:flex hover:opacity-90 transition-all duration-300 active:opacity-90">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">FAQ</Link>
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            className="hover:opacity-90 hover:text-white font-bold py-2 px-4 rounded border border-[#381932]"
            to="/login"
          >
            Login
          </Link>
          <Link
            className="bg-[#381932] hover:opacity-90 active:opacity-90 text-white font-bold py-2 px-4 rounded"
            to="/signup"
          >
            Sign Up
          </Link>
        </div>

        <button
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="md:hidden cursor-pointer text-[#381932]"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>



      <AnimatePresence>
        {isMenuOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="md:hidden bg-[#FFF3E6] text-gray-900 p-4 overflow-hidden"
        >
          <input
            type="text"
            placeholder="Search resturants, cuisines"
            className="mb-4 h-12 w-full rounded border px-3"
          />
          <ul className="mb-4 flex flex-col gap-3 text-lg font-semibold text-[#381932] hover:opacity-90 transition-all duration-300 active:opacity-90">
            <li><Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link></li>
            <li><Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link></li>
            <li><Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link></li>
            <li><Link to="/faq" onClick={() => setIsMenuOpen(false)}>FAQ</Link></li>
          </ul>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Link
              className="rounded border border-[#381932] px-4 py-2 text-center font-bold text-[#381932] hover:opacity-90"
              to="/login"
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              className="rounded bg-[#381932] px-4 py-2 text-center font-bold text-white hover:opacity-90"
              to="/signup"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default NavBar;
