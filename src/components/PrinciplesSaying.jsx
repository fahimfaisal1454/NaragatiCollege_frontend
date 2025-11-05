import React, { useEffect, useState } from "react";
import AxiosInstance from "./AxiosInstance";
import defaultImage from "../images/person.PNG";

export default function PrinciplesSaying() {
  const [principal, setPrincipal] = useState(null);

  const fetchPrincipal = async () => {
    try {
      const response = await AxiosInstance.get("principal-vice-principal/");
      if (response.data && response.data.length > 0) {
        setPrincipal(response.data[0]);
      }
    } catch (error) {
      console.error("Error fetching principal data:", error);
    }
  };

  useEffect(() => {
    fetchPrincipal();
  }, []);

  return (
    <section className="py-10 bg-white ">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-3xl font-extrabold text-blue-800">
         অধ্যক্ষের বার্তা
        </h2>
        <p className="mt-2 text-sm md:text-base text-gray-600 tracking-wide">
          নেতৃত্ব ও প্রেরণার উৎস
        </p>
        <div className="mt-3 mx-auto w-24 h-[3px] bg-yellow-500 rounded-full"></div>
      </div>

      {/* Card */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 md:p-10 grid md:grid-cols-3 gap-8 items-center">
          {/* Left: Photo */}
          <div className="flex justify-center">
            <img
              src={principal?.photo || defaultImage}
              alt="Principal"
              className="w-40 h-40 md:w-56 md:h-56 rounded-xl object-cover border-2 border-sky-500 shadow-sm"
            />
          </div>

          {/* Right: Message */}
          <div className="md:col-span-2 flex flex-col justify-between space-y-5 text-gray-800">
            <p className="text-[17px] leading-relaxed text-justify">
              {principal?.message || "প্রধান শিক্ষকের বার্তা লোড হচ্ছে..."}
            </p>
            <div className="text-right pt-2">
              <p className="font-semibold text-[#0A3B68] text-lg">
                — {principal?.full_name}
              </p>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
