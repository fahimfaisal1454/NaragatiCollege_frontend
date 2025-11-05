import React, { useState, useEffect } from "react";
import AxiosInstance from "../components/AxiosInstance";

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [instituteInfo, setInstituteInfo] = useState(null);
  const [selected, setSelected] = useState(null); // { image, caption, description }

  // Fetch gallery images
  const fetchGallery = async () => {
    try {
      const res = await AxiosInstance.get("gallery/");
      setGallery(res.data || []);
    } catch (err) {
      console.error("Failed to fetch gallery info:", err);
    }
  };

  // Fetch institution
  const fetchInstitution = async () => {
    try {
      const res = await AxiosInstance.get("institutions/");
      setInstituteInfo(res.data?.[0] || null);
    } catch (err) {
      console.error("Failed to fetch institution info:", err);
    }
  };

  useEffect(() => {
    fetchInstitution();
    fetchGallery();
  }, []);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="bg-gray-100 py-8 px-4 h-max">
      <h1 className="text-3xl md:text-4xl text-center mb-8 text-[#0A3B68] font-bold">
        {instituteInfo ? `${instituteInfo.name} - গ্যালারি` : "Loading..."}
      </h1>

      {/* Gallery Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {gallery.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() =>
              setSelected({
                image: item.image,
                caption: item.caption,
                description: item.description || item.caption || "",
              })
            }
            className="group relative overflow-hidden rounded-lg shadow bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {/* 4:3 ratio box (pb-[75%] gives 4:3) */}
            <div className="relative w-full pb-[75%]">
              <img
                src={item.image}
                alt={item.caption ? String(item.caption) : `Gallery ${idx + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                loading="lazy"
              />
              {/* bottom overlay with short caption */}
              {item.caption ? (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                  <p className="text-white text-xs line-clamp-1">
                    {item.caption}
                  </p>
                </div>
              ) : null}
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="w-full max-w-4xl rounded-xl bg-white shadow-2xl overflow-hidden">
            {/* Image */}
            <div className="bg-black">
              <img
                src={selected.image}
                alt={selected.caption || "Photo"}
                className="mx-auto max-h-[80vh] w-auto object-contain"
              />
            </div>

            {/* Text */}
            <div className="p-4">
              {selected.caption ? (
                <h3 className="text-lg font-semibold text-gray-800">
                  {selected.caption}
                </h3>
              ) : null}
              {selected.description ? (
                <p className="mt-1 text-sm text-gray-600">
                  {selected.description}
                </p>
              ) : null}

              <div className="mt-4 flex justify-end gap-2">
                <button
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm"
                >
                  Close (Esc)
                </button>
                <a
                  href={selected.image}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md bg-sky-600 hover:bg-sky-700 text-white text-sm"
                >
                  Open Original
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
