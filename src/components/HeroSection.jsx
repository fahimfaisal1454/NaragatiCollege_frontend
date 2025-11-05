import React, { useEffect, useMemo, useRef, useState } from "react";
import Banner1 from "../images/banners/banner1.jpg";
import Banner2 from "../images/banners/banner2.jpg";
import Banner3 from "../images/banners/banner3.jpg";
import AxiosInstance from "./AxiosInstance";


// --- Small helpers ---
const fixUrl = (u) => {
  if (!u) return null;
  try {
    const parsed = new URL(u);
    return parsed.href;
  } catch {
    const base = import.meta?.env?.VITE_API_BASE_URL || window.location.origin;
    if (u.startsWith("/")) return `${base}${u}`;
    return `${base}/${u}`;
  }
};

// Head photo with load animation
const AnimatedHeadPhoto = ({ src, name }) => {
  const [loaded, setLoaded] = useState(false);
  const resolved = src ? fixUrl(src) : null;
  const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name || "User"
  )}&background=random`;

  return (
    <img
      src={resolved || fallback}
      alt={name || "Head Teacher"}
      onLoad={() => setLoaded(true)}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
      className={`w-48 h-48 rounded-full object-cover border border-slate-200 shadow-md transition-all duration-700
        ${loaded ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
    />
  );
};

// --- Hooks ---
function useAutoRotate(length, delay = 4000) {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef(null);
  useEffect(() => {
    if (!length) return;
    timerRef.current = setInterval(
      () => setIdx((i) => (i + 1) % length),
      delay
    );
    return () => clearInterval(timerRef.current);
  }, [length, delay]);
  return [idx, setIdx];
}

function useTicker(length, delay = 2000) {
  const [i, setI] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (!length) return;
    ref.current = setInterval(() => setI((p) => (p + 1) % length), delay);
    return () => clearInterval(ref.current);
  }, [length, delay]);
  return [i, setI];
}

// Hook for zoom animation
function useZoomAnimation(duration = 8000) {
  const [isZoomed, setIsZoomed] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIsZoomed(prev => !prev);
    }, duration);
    
    return () => clearInterval(interval);
  }, [duration]);
  
  return isZoomed;
}

// --- Rotator component for founders ---
const FoundersRotator = ({ founders }) => {
  const [active] = useTicker(founders.length, 3000);

  return (
    <div className="relative h-[300px]"> 
      {founders.map((f, idx) => (
        <div
          key={f.name}
          className={`
            absolute inset-0 flex flex-col items-center justify-center p-3 rounded-lg
            border border-slate-200 bg-white text-center
            transition-all duration-500
            ${idx === active
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3 pointer-events-none"}
          `}
          aria-hidden={idx !== active}
        >
          <img
            src={f.img}
            alt={f.title}
            className="w-48 h-48 mb-3 rounded-full object-cover border border-slate-200 shadow-md"
          />
          <p className="text-base text-slate-500">{f.title}</p>
          <p className="text-lg font-semibold text-slate-800">{f.name}</p>
        </div>
      ))}
    </div>
  );
};

export default function HeroShowcase() {
  const [institute, setInstitute] = useState(null);
  const [principal, setPrincipal] = useState(null);
  const [vicePrincipal, setVicePrincipal] = useState(null);
  const [loading, setLoading] = useState(true);

  // Zoom animation hook
  const isZoomed = useZoomAnimation(6000);

  // Fetch institute + principal + vice principal
  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const [instRes, pvRes] = await Promise.allSettled([
          AxiosInstance.get("institutions/"),
          AxiosInstance.get("principal-vice-principal/"),
        ]);

        if (instRes.status === "fulfilled" && instRes.value?.data?.length) {
          isMounted && setInstitute(instRes.value.data[0]);
        }

        if (pvRes.status === "fulfilled" && Array.isArray(pvRes.value?.data)) {
          const p = pvRes.value.data.find((x) => x.designation === "principal");
          const vp = pvRes.value.data.find((x) => x.designation === "vice_principal");
          
          isMounted && setPrincipal(p || null);
          isMounted && setVicePrincipal(vp || null);
        }
      } catch (err) {
        console.error("Hero data fetch failed:", err);
      } finally {
        isMounted && setLoading(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  // Use institution image in carousel if available, otherwise use static images
  const slides = useMemo(() => {
    if (institute?.institution_image) {
      return [fixUrl(institute.institution_image),];
    }
    return [];
  }, [institute]);

  const [active, setActive] = useAutoRotate(slides.length, 4500);

  return (
    <div className="w-full">
      {/* Main 3-column showcase */}
      <div className="max-w-7xl mx-auto px-3 md:px-4 lg:px-6 py-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Principal */}
          <section className="lg:col-span-3">
            <div className="flex flex-col items-center text-center rounded-2xl border border-slate-200 shadow-sm bg-white p-4 h-94">
              {loading ? (
                <div className="w-48 h-48 rounded-full bg-slate-200 animate-pulse mb-3" />
              ) : (
                <AnimatedHeadPhoto
                  src={principal?.photo}
                  name={principal?.full_name || "Principal"}
                />
              )}

              <h3 className="mt-3 text-xl font-bold text-slate-800">
                {principal?.full_name || "অধ্যক্ষ"}
              </h3>
              <p className="text-sm text-slate-500">
                {principal?.designation === "principal"
                  ? "অধ্যক্ষ"
                  : principal?.designation === "vice_principal"
                  ? "উপাধ্যক্ষ"
                  : "অধ্যক্ষ"}
              </p>

              <div className="mt-3 space-y-1.5">
                {principal?.contact_phone && (
                  <a
                    href={`tel:${principal.contact_phone}`}
                    className="block text-sm text-slate-700 hover:text-slate-900"
                  >
                    📞 {principal.contact_phone}
                  </a>
                )}
                {principal?.contact_email && (
                  <a
                    href={`mailto:${principal.contact_email}`}
                    className="block text-sm text-slate-700 hover:text-slate-900"
                  >
                    ✉️ {principal.contact_email}
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* MIDDLE: Institution Image Showcase with Auto Zoom */}
          <section className="lg:col-span-6">
            <div className="relative h-[320px] md:h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              {/* Carousel for all images */}
              {slides.map((src, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={src}
                    alt={`slide-${i}`}
                    className={`w-full h-full object-cover transition-transform duration-[3000ms] ease-in-out ${
                      isZoomed ? "scale-110" : "scale-100"
                    }`}
                  />
                </div>
              ))}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              
              {/* Institution Info Overlay */}
              {institute && (
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white bg-gradient-to-t from-black/80 to-transparent">
                  
                </div>
              )}
              
         
            </div>

            <div className="mt-3 text-center">
              <p className="text-sm md:text-base text-slate-600">
                {institute?.motto || institute?.address 
                  ? (institute.motto ? `"${institute.motto}" - ${institute.address}` : institute.address)
                  : "গুণগত শিক্ষার অঙ্গীকারে—আমাদের অগ্রযাত্রা।"}
              </p>
            </div>
          </section>

          {/* RIGHT: Vice Principal */}
          <section className="lg:col-span-3">
            <div className="flex flex-col items-center text-center rounded-2xl border border-slate-200 shadow-sm bg-white p-4 h-94">
              {loading ? (
                <div className="w-48 h-48 rounded-full bg-slate-200 animate-pulse mb-3" />
              ) : (
                <AnimatedHeadPhoto
                  src={vicePrincipal?.photo}
                  name={vicePrincipal?.full_name || "Vice Principal"}
                />
              )}

              <h3 className="mt-3 text-xl font-bold text-slate-800">
                {vicePrincipal?.full_name || "উপাধ্যক্ষ"}
              </h3>
              <p className="text-sm text-slate-500">
                {vicePrincipal?.designation === "vice_principal"
                  ? "উপাধ্যক্ষ"
                  : "উপাধ্যক্ষ"}
              </p>

              <div className="mt-3 space-y-1.5">
                {vicePrincipal?.contact_phone && (
                  <a
                    href={`tel:${vicePrincipal.contact_phone}`}
                    className="block text-sm text-slate-700 hover:text-slate-900"
                  >
                    📞 {vicePrincipal.contact_phone}
                  </a>
                )}
                {vicePrincipal?.contact_email && (
                  <a
                    href={`mailto:${vicePrincipal.contact_email}`}
                    className="block text-sm text-slate-700 hover:text-slate-900"
                  >
                    ✉️ {vicePrincipal.contact_email}
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}