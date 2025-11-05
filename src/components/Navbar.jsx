// src/components/Navbar.jsx
import ClgLogo from "../images/clglogo.jpg";
import { useState, useEffect, useRef } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
  FaUserAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { IoIosLogOut } from "react-icons/io";
import { IoChevronDown } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import { useUser } from "../Provider/UseProvider";
import { MdDashboard } from "react-icons/md";
import AxiosInstance from "./AxiosInstance";

export default function Navbar() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [mobileAcademicOpen, setMobileAcademicOpen] = useState(false);
  const [instituteInfo, setInstituteInfo] = useState(null);
  const { user } = useUser();

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  const fetchInstitution = async () => {
    try {
      const res = await AxiosInstance.get("institutions/");
      setInstituteInfo(res.data?.[0]);
    } catch (err) {
      console.error("Failed to fetch institution info:", err);
    }
  };

  useEffect(() => {
    fetchInstitution();
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-sm bg-white/80 shadow-sm">
      {/* Top Strip */}
      <div className="bg-white/10 backdrop-blur-md shadow-sm border-b border-white/20 px-4 py-1 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-sm text-black z-50">
        {/* Scrolling Text */}
        <div className="overflow-hidden w-full md:max-w-[70%]">
          <div
            className="inline-block whitespace-nowrap animate-[scroll_20s_linear_infinite] font-medium tracking-wide"
            style={{ paddingLeft: "100%" }}
          >
            📣 ফলাফল-২০২৫ | মানবিক শাখার বিজ্ঞপ্তি | বিজ্ঞান বিভাগের বিজ্ঞপ্তি |
            পরীক্ষার রুটিন | ভর্তি শুরু |
          </div>
        </div>

        {/* Social / User Icons */}
        <div className="flex justify-center md:justify-end gap-3 text-lg text-black">
          <a
            href="#"
            className="bg-white/70 hover:bg-sky-200 p-2 rounded-full transition"
            aria-label="Facebook"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="bg-white/70 hover:bg-sky-200 p-2 rounded-full transition"
            aria-label="Twitter"
          >
            <FaTwitter />
          </a>
          <a
            href="#"
            className="bg-white/70 hover:bg-rose-200 p-2 rounded-full transition"
            aria-label="YouTube"
          >
            <FaYoutube />
          </a>
          <a
            href="#"
            className="bg-white/70 hover:bg-blue-200 p-2 rounded-full transition"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
          {!user ? (
            <Link
              to="/login"
              className="bg-white/70 hover:bg-green-200 p-2 rounded-full transition"
              aria-label="Login"
            >
              <FaUserAlt />
            </Link>
          ) : user.role === "Admin" ? (
            <Link
              to="/dashboard"
              className="bg-white/70 hover:bg-green-200 p-2 rounded-full transition"
              aria-label="Dashboard"
            >
              <MdDashboard />
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-white/70 hover:bg-red-200 p-2 rounded-full transition"
              aria-label="Logout"
            >
              <IoIosLogOut />
            </button>
          )}
        </div>
      </div>

      {/* Main Nav Section */}
      <div className="max-w-7xl mx-auto flex items-center justify-between md:gap-16 py-3 px-2">
        {/* Logo + Institute */}
        <div className="flex items-center space-x-3">
          <img
            src={instituteInfo?.logo}
            className="h-20 w-20 rounded-full object-cover"
            alt="Logo"
          />
          <div>
            <div className="text-xl font-extrabold text-blue-800 md:text-1xl">
              {instituteInfo?.name}
            </div>
            <div className="text-sm md:text-base font-semibold text-gray-700">
              {instituteInfo?.address}
            </div>
          </div>
        </div>

        {/* Nav Links - Desktop */}
        <nav className="hidden md:flex items-center  text-sm font-semibold">
          <NavLinkItem to="/" label="Home" />

          {/* Academic dropdown (no /academic link) */}
          <AcademicMenu />

          <NavLinkItem to="/facnstaff" label="Faculty & Staff" />
          {/* <NavLinkItem to="/admission" label="Admission" /> */}
          <NavLinkItem to="/gallery" label="Gallery" />
          <NavLinkItem to="/notice" label="Notice" />
          <NavLinkItem to="/contact" label="Contact" />
        </nav>

        {/* Right Side Icons - Mobile Toggle */}
        <div className="flex items-center md:hidden gap-3">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle menu"
          >
            {showMobileMenu ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden bg-white text-[#0a3b68] border-t shadow-lg px-4 py-3 space-y-2 text-sm font-semibold">
          <MobileNavLink
            to="/"
            label="Home"
            onClick={() => setShowMobileMenu(false)}
          />

          {/* Mobile: Academic collapsible */}
          <div className="border-t pt-2">
            <button
              onClick={() => setMobileAcademicOpen((s) => !s)}
              className="w-full flex items-center justify-between py-2"
              aria-expanded={mobileAcademicOpen}
              aria-controls="mobile-academic"
            >
              <span className="text-blue-800">Academic</span>
              <IoChevronDown
                className={`transition-transform ${
                  mobileAcademicOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileAcademicOpen && (
              <div id="mobile-academic" className="pl-3 space-y-1">
                <MobileNavLink
                  to="/results"
                  label="Results"
                  onClick={() => setShowMobileMenu(false)}
                />
                <MobileNavLink
                  to="/routine"
                  label="Routines"
                  onClick={() => setShowMobileMenu(false)}
                />
              </div>
            )}
          </div>

          <MobileNavLink
            to="/facnstaff"
            label="Faculty & Staff"
            onClick={() => setShowMobileMenu(false)}
          />
          <MobileNavLink
            to="/admission"
            label="Admission"
            onClick={() => setShowMobileMenu(false)}
          />
          <MobileNavLink
            to="/gallery"
            label="Gallery"
            onClick={() => setShowMobileMenu(false)}
          />
          <MobileNavLink
            to="/notice"
            label="Notice"
            onClick={() => setShowMobileMenu(false)}
          />
          <MobileNavLink
            to="/contact"
            label="Contact"
            onClick={() => setShowMobileMenu(false)}
          />
        </div>
      )}
    </header>
  );
}

/* ---------- Desktop Academic Dropdown (modern glassy menu) ---------- */
function AcademicMenu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const btnRef = useRef(null);

  // Close on outside click or Esc
  useEffect(() => {
    const onClick = (e) => {
      if (!panelRef.current || !btnRef.current) return;
      if (
        !panelRef.current.contains(e.target) &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        ref={btnRef}
        onClick={() => setOpen((s) => !s)}
        onMouseEnter={() => setOpen(true)}
        className={`
          group inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold
          transition-colors duration-200
          text-slate-700 hover:text-blue-700
        `}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="academic-menu"
      >
        Academic
        <IoChevronDown
          className={`text-base transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Panel */}
      <div
        ref={panelRef}
        id="academic-menu"
        onMouseLeave={() => setOpen(false)}
        className={`
          absolute left-0 mt-2 w-64
          transition-all duration-200 origin-top
          ${
            open
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-95 pointer-events-none"
          }
        `}
      >
        {/* Arrow */}
        <div className="relative">
          <div className="absolute -top-2 left-6 h-4 w-4 rotate-45 bg-white/90 backdrop-blur-sm border border-gray-200"></div>
        </div>

        {/* Content card */}
        <div
          className="
            relative z-10 rounded-xl border border-gray-200
            bg-white/90 backdrop-blur-sm shadow-xl ring-1 ring-black/5
            overflow-hidden
          "
          role="menu"
          tabIndex={-1}
        >
          <div className="p-2 grid grid-cols-1 gap-1">
            <MenuItem
              to="/results"
              title="Results"
              subtitle="View Public & Internal exam results"
            />
            <MenuItem
              to="/routine"
              title="Routines"
              subtitle="Academic & Exam timetable"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuItem({ to, title, subtitle }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `
        block rounded-lg px-3 py-2
        transition-all duration-200
        ${
          isActive
            ? "bg-lime-50 text-blue-800 ring-1 ring-green-200"
            : "hover:bg-slate-50 hover:shadow-sm text-slate-700"
        }
      `}
      role="menuitem"
    >
      <div className="text-sm font-semibold">{title}</div>
      <div className="text-xs text-slate-500">{subtitle}</div>
    </NavLink>
  );
}

/* ----------------- Small helpers to keep JSX clean ----------------- */
function NavLinkItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
          relative px-3 py-2 text-sm whitespace-nowrap transition-colors duration-300 
          ${isActive ? "text-blue-800" : "text-slate-700 hover:text-blue-700"}
          after:absolute after:bottom-0 after:left-0 after:h-[2px] font-black after:bg-yellow-600
          after:transition-all after:duration-300
          ${
            isActive
              ? "after:w-full"
              : "after:w-0 hover:after:w-full font-black"
          }
        `
      }
    >
      {label}
    </NavLink>
  );
}

function MobileNavLink({ to, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `block py-2 whitespace-nowrap ${
          isActive
            ? "text-yellow-600 border-b border-yellow-400"
            : "hover:text-yellow-600"
        }`
      }
    >
      {label}
    </NavLink>
  );
}
