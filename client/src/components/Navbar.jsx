import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import AuthModal from "./AuthModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Services", id: "services" },
    { label: "Feedbacks", id: "feedbacks" },
    { label: "About Us", id: "about" },
  ];

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      setIsAuthenticated(!!token);
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("authStateChanged", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authStateChanged", checkAuth);
    };
  }, []);

  const handleAuthClick = () => {
    setIsAuthModalOpen(true);
    setIsOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setIsAuthenticated(false);
    setIsOpen(false);

    window.dispatchEvent(new Event("authStateChanged"));
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);

    window.dispatchEvent(new Event("authStateChanged"));
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 z-50 w-full rounded-md backdrop-blur-md bg-black/40 border-b border-white/10">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-1">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center text-3xl font-bold bg-linear-to-r from-blue-500 to-green-400 bg-clip-text text-transparent gap-3 cursor-pointer"
              onClick={() => scrollToSection("home")}
            >
              <img
                src="/icons.webp"
                alt="Logo"
                className="w-14 h-14"
              />
              <span>MediLink</span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => scrollToSection(item.id)}
                    className="relative px-3 py-2 rounded-md text-md font-medium text-gray-300 hover:text-white cursor-pointer group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-blue-400 to-teal-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </motion.button>
                ))}

                {isAuthenticated ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={handleLogout}
                    className="px-3 py-2 rounded-md text-md font-medium text-red-500 hover:text-red-700"
                  >
                    Log Out
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={handleAuthClick}
                    className="px-3 py-2 rounded-md text-md font-medium text-blue-500 hover:text-blue-700"
                  >
                    Login
                  </motion.button>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-400 hover:text-white"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-black/90 backdrop-blur-lg"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-bold text-gray-300 hover:text-white"
                >
                  {item.label}
                </button>
              ))}

              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-bold text-red-500 hover:text-red-700"
                >
                  Log Out
                </button>
              ) : (
                <button
                  onClick={handleAuthClick}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-bold text-blue-500 hover:text-blue-700"
                >
                  Login
                </button>
              )}
            </div>
          </motion.div>
        )}
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        setIsOpen={setIsOpen}
        setIsAuthModalOpen={setIsAuthModalOpen}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
};

export default Navbar;