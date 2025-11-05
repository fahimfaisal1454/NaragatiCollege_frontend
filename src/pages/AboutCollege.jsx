import React, { useEffect, useState, useMemo } from "react";
import AxiosInstance from "../components/AxiosInstance";
import clgLogo from "../images/clglogo.jpg";

export default function AboutCollege() {
  const establishedYear = 2000;
  const currentYear = new Date().getFullYear();
  const totalYears = currentYear - establishedYear;

  const [teachers, setTeachers] = useState([]);
  const [instituteInfo, setInstituteInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  const teacherCount = useMemo(() => teachers?.length || 0, [teachers]);

  const formatDate = (iso) => {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  };

  const fetchInstitution = async () => {
    try {
      setLoading(true);
      const res = await AxiosInstance.get("institutions/");
      setInstituteInfo(res.data?.[0] || null);
    } catch (err) {
      console.error("Failed to fetch institution info:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchFaculty = async () => {
    try {
      const response = await AxiosInstance.get("teachers/");
      setTeachers(response.data || []);
    } catch (error) {
      console.error("Error fetching faculty:", error);
    }
  };

  useEffect(() => {
    fetchInstitution();
    fetchFaculty();
  }, []);

  const name = instituteInfo?.name || "শিক্ষা প্রতিষ্ঠান";
  const govtNo = instituteInfo?.government_approval_number || "—";
  const govtDate = formatDate(instituteInfo?.government_approval_date);
  const history =
    instituteInfo?.history ||
    "এই শিক্ষাপ্রতিষ্ঠান মানসম্মত, অন্তর্ভুক্তিমূলক ও সময়োপযোগী শিক্ষার মাধ্যমে সুনাগরিক গঠনে অঙ্গীকারবদ্ধ।";
  const mission =
    instituteInfo?.mission ||
    "মানসম্মত শিক্ষা, নৈতিকতা ও আধুনিক প্রযুক্তি জ্ঞানের সমন্বয়ে শিক্ষার্থীদের দক্ষতা বৃদ্ধি।";
  const objective =
    instituteInfo?.objective ||
    "পরীক্ষা ফল উন্নয়ন, সহশিক্ষা কার্যক্রমে অংশগ্রহণ, এবং শিক্ষার্থীদের নেতৃত্বগুণ বিকাশ নিশ্চিত করা।";

  const logoSrc = instituteInfo?.logo || clgLogo;
  const coverSrc = instituteInfo?.institution_image || null;

  return (
    <section id="about-college" className="bg-white">
      {/* Top banner / cover */}
     

      {/* Body */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* About / History */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                শিক্ষা প্রতিষ্ঠান পরিচিতি / ইতিহাস
              </h2>
              {loading ? (
                <p className="text-gray-500">তথ্য লোড হচ্ছে…</p>
              ) : (
                <p className="text-gray-700 leading-8 text-justify">{history}</p>
              )}
            </div>

            {/* Mission & Objective */}
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-xl font-semibold text-slate-900">লক্ষ্য</h3>
                </div>
                <p className="text-gray-700 leading-7">
                  {mission}
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">📌</span>
                  <h3 className="text-xl font-semibold text-slate-900">
                    উদ্দেশ্য
                  </h3>
                </div>
                <p className="text-gray-700 leading-7">
                  {objective}
                </p>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}
