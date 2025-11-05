import React, { useEffect, useState } from "react";
import AxiosInstance from "../components/AxiosInstance";
import defaultPhoto from "../images/person.PNG";

export default function Administration() {
  const [members, setMembers] = useState([]);

  const fetchMembers = async () => {
    try {
      const response = await AxiosInstance.get("committee-members/");
      setMembers(response.data || []);
    } catch (error) {
      console.error("Error fetching committee members:", error);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return (
    <section id="administration" className="py-10 bg-white ">
      {/* Section Header */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-3xl font-extrabold text-blue-800">
          কলেজ প্রশাসন
        </h2>
        <p className="mt-2 text-sm md:text-base text-gray-600 tracking-wide">
          নিবেদিতপ্রাণ নেতৃবৃন্দ
        </p>
        <div className="mt-3 mx-auto w-24 h-[3px] bg-yellow-500 rounded-full"></div>
      </div>

      {/* Members Grid */}
      <div className="max-w-6xl mx-auto px-4 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {members.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 p-6 flex flex-col items-center text-center transition hover:shadow-md"
          >
            {/* Profile Image */}
            <img
              src={member.photo || defaultPhoto}
              alt={member.full_name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-sky-500 shadow-sm mb-4"
            />

            {/* Member Info */}
            <h3 className="text-lg md:text-xl font-semibold text-[#0a3b68] mb-1">
              {member.full_name}
            </h3>
            <p className="text-sm text-gray-600">{member.role}</p>
          </div>
        ))}

        {/* If no members */}
        {members.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10 bg-white rounded-xl shadow-sm ring-1 ring-gray-200">
            কোন প্রশাসনিক তথ্য পাওয়া যায়নি।
          </div>
        )}
      </div>
    </section>
  );
}
