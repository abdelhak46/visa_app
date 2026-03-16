import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  // Handle scroll state
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent page scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
      document.body.dataset.scrollY = scrollY;
    } else {
      const scrollY = document.body.dataset.scrollY;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      if (scrollY) window.scrollTo(0, parseInt(scrollY, 10));
    }
  }, [isMenuOpen]);

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    if (href.startsWith("#")) {
      if (location.pathname !== "/") navigate("/" + href);
      else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const t =
    language === "ar"
      ? {
          home: "الرئيسية",
          evisa: "التأشيرة",
          about: "حول",
          languageButton: "English",
        }
      : {
          home: "Home",
          evisa: "eVisa",
          about: "About",
          languageButton: "العربية",
        };

  const navItems = [
    { name: t.home, path: "/", type: "route" },
    { name: t.evisa, path: "/evisa", type: "route" },
    { name: t.about, path: "#about", type: "anchor" },
  ];

  const linkClasses = (isScrolled) =>
    `relative py-2 text-sm font-medium transition-all duration-300 ${
      isScrolled ? "text-gray-700 hover:text-emerald-600" : "text-white/90 hover:text-white"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-white/90 backdrop-blur-md border-b border-gray-100"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div
                className={`relative flex items-center justify-center transition-all duration-500 ${
                  isScrolled ? "w-10 h-10" : "w-12 h-12"
                }`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl transition-transform duration-500 group-hover:scale-105 ${
                    isScrolled ? "rotate-0" : "rotate-6"
                  }`}
                ></div>
                <span
                  className={`text-white font-bold relative transition-all duration-300 ${
                    isScrolled ? "text-lg" : "text-xl"
                  }`}
                >
                  V
                </span>
              </div>
              <span
                className={`font-bold tracking-tight transition-all duration-300 ${
                  isScrolled ? "text-xl text-gray-900" : "text-2xl text-white"
                }`}
              >
                VisaHub
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item, i) =>
                item.type === "route" ? (
                  <Link key={i} to={item.path} className={linkClasses(isScrolled)}>
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={i}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.path);
                    }}
                    className={linkClasses(isScrolled)}
                  >
                    {item.name}
                  </a>
                )
              )}
              {/* Language Toggle (Desktop) */}
              <button
                onClick={toggleLanguage}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  isScrolled
                    ? "bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-emerald-600"
                    : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm"
                }`}
              >
                <Globe size={16} />
                <span>{t.languageButton}</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              {/* Language Toggle (Mobile - always visible) */}
              <button
                onClick={toggleLanguage}
                className={`p-2 rounded-xl transition-all duration-300 ${
                  isScrolled ? "hover:bg-gray-100 text-gray-700" : "hover:bg-white/10 text-white"
                }`}
                aria-label="Toggle language"
              >
                <Globe size={20} />
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-xl transition-all duration-300 ${
                  isScrolled ? "hover:bg-gray-100 text-gray-700" : "hover:bg-white/10 text-white"
                }`}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-full max-w-xs bg-white shadow-2xl transform transition-transform duration-400 ease-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Mobile Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
                <span className="font-bold text-xl text-gray-900">VisaHub</span>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
              {navItems.map((item, i) =>
                item.type === "route" ? (
                  <Link
                    key={i}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={i}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.path);
                    }}
                    className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all duration-300"
                  >
                    {item.name}
                  </a>
                )
              )}
            </nav>
          </div>
        </aside>
      </div>
    </>
  );
}
