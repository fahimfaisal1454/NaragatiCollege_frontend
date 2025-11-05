import { useEffect, useMemo, useState } from "react";
import { CalendarDays, FileDown, Search, AlertCircle } from "lucide-react";
import AxiosInstance from "../../components/AxiosInstance";

function pickDate(n) {
  return n?.date || n?.created_at || n?.updated_at || null;
}

function parseDate(dStr) {
  const d = dStr ? new Date(dStr) : null;
  return d && !isNaN(d.getTime()) ? d : null;
}

function formatDate(dStr) {
  const d = parseDate(dStr);
  if (!d) return "N/A";
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function isNew(dStr) {
  const d = parseDate(dStr);
  if (!d) return false;
  const diff = Date.now() - d.getTime();
  return diff <= 7 * 24 * 60 * 60 * 1000;
}

export default function Notice() {
  const [rawNotices, setRawNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const resultsPerPage = 6;

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get("notices/");
        const data = Array.isArray(res?.data) ? res.data : [];

        // Normalize + sort (latest first)
        const normalized = data
          .map((n) => {
            const rawDate = pickDate(n);
            const dt = parseDate(rawDate);
            return {
              id: n.id ?? Math.random().toString(36).slice(2),
              rawDate: rawDate,
              sortTime: dt ? dt.getTime() : 0,
              date: formatDate(rawDate),
              title: n.title ?? "Untitled",
              description: n.description ?? "",
              category: n.category ?? "General",
              downloadLink: n.pdf_file ?? "",
            };
          })
          .sort((a, b) => b.sortTime - a.sortTime);

        setRawNotices(normalized);
      } catch (e) {
        console.error("Error fetching notices:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Filter
  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q || q === "all") return rawNotices;
    return rawNotices.filter((n) => {
      const hay = `${n.title} ${n.category} ${n.description}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchTerm, rawNotices]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / resultsPerPage) || 1;
  const idxLast = currentPage * resultsPerPage;
  const idxFirst = idxLast - resultsPerPage;
  const currentResults = filtered.slice(idxFirst, idxLast);

  // Reset page on search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  return (
    <div className="pt-0 pb-10 bg-[#D2D3D4]">
      <div className="max-w-5xl border border-slate-300 rounded-2xl p-6 mt-6 mx-auto bg-white shadow">
        <div className="flex items-center justify-between gap-3 mb-5">
          <h1 className="text-3xl font-extrabold text-[#0a3b68]">
            কলেজ নোটিশ বোর্ড
          </h1>
          
        </div>


        <div class="flex items-center gap-2 mb-4">
            <button 
              className={`${searchTerm === "all"? "bg-blue-500 text-white" : "bg-white text-black"} border rounded-lg px-2 py-1 cursor-pointer`}
              onClick={() => setSearchTerm("all")}
              >
                সকল নোটিশ
            </button>
            <button 
              className={`${searchTerm === "government_order"? "bg-blue-500 text-white" : "bg-white text-black"} border rounded-lg px-2 py-1 cursor-pointer`}
              onClick={() => setSearchTerm("government_order")}
              >
                সরকারি আদেশ
            </button>
            <button 
              className={`${searchTerm === "executive_order"? "bg-blue-500 text-white" : "bg-white text-black"} border rounded-lg px-2 py-1 cursor-pointer`}
              onClick={() => setSearchTerm("executive_order")}
              >
                নির্বাহী আদেশ
            </button>
            <button 
              className={`${searchTerm === "notification"? "bg-blue-500 text-white" : "bg-white text-black"} border rounded-lg px-2 py-1 cursor-pointer`}
              onClick={() => setSearchTerm("notification")}
              >
                প্রজ্ঞাপন
            </button>
          </div>
          

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-xl border border-slate-200 p-4"
              >
                <div className="h-5 w-28 bg-slate-200 rounded mb-3" />
                <div className="h-4 w-3/4 bg-slate-200 rounded mb-2" />
                <div className="h-4 w-2/3 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && currentResults.length === 0 && (
          <div className="flex items-center gap-3 text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <AlertCircle className="h-6 w-6" />
            <div>
              <div className="font-semibold">No results found</div>
              <div className="text-sm">
                Try a different search term or clear the search.
              </div>
            </div>
          </div>
        )}

        {/* List */}
        {!loading && currentResults.length > 0 && (
          <div className="space-y-4">
            {currentResults.map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-slate-200 p-4 hover:shadow-md transition bg-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  {/* Left: title + meta */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="inline-flex items-center gap-1 text-slate-600 text-sm">
                        <CalendarDays className="w-4 h-4" />
                        {n.date}
                      </span>
                      <span className="px-2 py-0.5 text-xs rounded-full bg-[#0a3b68]/10 text-[#0a3b68] font-semibold">
                        {n.category}
                      </span>
                      {isNew(n.rawDate) && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-700 font-semibold">
                          NEW
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-800 break-words">
                      {n.title}
                    </h2>
                    {n.description ? (
                      <p className="mt-1 text-slate-600 text-sm sm:text-base break-words">
                        {n.description.length > 160
                          ? n.description.slice(0, 160) + "…"
                          : n.description}
                      </p>
                    ) : null}
                  </div>

                  {/* Right: action */}
                  <div className="shrink-0 flex items-center sm:mt-0 mt-2">
                    {n.downloadLink ? (
                      <a
                        href={n.downloadLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#0a3b68] hover:bg-[#082a52] text-white font-semibold px-3 py-2 rounded-lg"
                      >
                        <FileDown className="h-4 w-4" />
                        Download
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 bg-slate-200 text-slate-500 px-3 py-2 rounded-lg cursor-not-allowed">
                        <FileDown className="h-4 w-4" />
                        Not Available
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center mt-6 gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1.5 rounded-lg border ${
                currentPage === 1
                  ? "text-gray-400 border-gray-200"
                  : "text-slate-700 border-slate-300 hover:bg-slate-100"
              }`}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1.5 rounded-lg border ${
                  currentPage === i + 1
                    ? "bg-[#0a3b68] text-white border-[#0a3b68]"
                    : "text-slate-700 border-slate-300 hover:bg-slate-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-3 py-1.5 rounded-lg border ${
                currentPage === totalPages
                  ? "text-gray-400 border-gray-200"
                  : "text-slate-700 border-slate-300 hover:bg-slate-100"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
