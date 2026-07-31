import {
  Menu,
  Moon,
  Sun,
  X
} from "lucide-react";

import {
  useEffect,
  useState
} from "react";

import {
  Link
} from "react-scroll";

import {
  useTheme
} from "../../context/themeContext";

import "./Navbar.css";


const links = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "services",
  "contact",
];


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-[1440px] mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-blue-400">
          EO.
        </h1>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link}
              to={link}
              smooth={true}
              duration={600}
              spy={true}
              onClick={() => setActive(link)}
              className={`nav_link cursor-pointer capitalize transition ${active === link ? "active text-blue-400" : "text-slate-300 hover:text-white"
                }`}
            >
              {link}
            </Link>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-4 text-slate-200">
          {/* THEME TOGGLE (Uncommented & cleaned up styling) */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-slate-800/60 transition cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-800/60 transition cursor-pointer"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-slate-950/95 border-t border-slate-800 backdrop-blur-xl absolute left-0 w-full window-drop shadow-lg animate-fadeIn">
          {links.map((link) => (
            <Link
              key={link}
              to={link}
              smooth={true}
              duration={600}
              onClick={() => {
                setActive(link);
                setOpen(false);
              }}
              className={`mobile_link block px-6 py-4 capitalize border-b border-slate-800/50 cursor-pointer transition ${active === link ? "active bg-slate-900 text-blue-400" : "text-slate-300 hover:bg-slate-900/50"
                }`}
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}