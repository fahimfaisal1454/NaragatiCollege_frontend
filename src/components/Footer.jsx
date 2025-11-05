import React, { useState, useEffect } from "react";
import AxiosInstance from "./AxiosInstance";

export default function Footer() {
  const [institutionInfo, setInstitutionInfo] = useState(null);

  const fetchInstitutionInfo = async () => {
    try {
      const response = await AxiosInstance.get("institutions/");
      if (response.data && response.data.length > 0) {
        setInstitutionInfo(response.data[0]);
      }
    } catch (error) {
      console.error("Failed to fetch institution info:", error);
    }
  };

  useEffect(() => {
    fetchInstitutionInfo();
  }, []);

  if (!institutionInfo) {
    return <div>Loading...</div>;
  }

  return (
    <footer className="w-full bg-blue-950 text-gray-100 text-sm mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* College Info */}
        <div className="md:w-1/2 space-y-1">
          <h1 className="text-2xl font-semibold">{institutionInfo.name}</h1>
          <p>ঠিকানা: {institutionInfo.address}</p>
          <p>লোকেশন কোড: {institutionInfo.location_code}</p>
          <p>
            📞 ফোন:{" "}
            <a
              href={`tel:${institutionInfo.contact_phone}`}
              className="hover:underline"
            >
              {institutionInfo.contact_phone}
            </a>
          </p>
          <p>
            📧 ইমেইল:{" "}
            <a
              href={`mailto:${institutionInfo.contact_email}`}
              className="hover:underline"
            >
              {institutionInfo.contact_email}
            </a>
          </p>
        </div>

        {/* Google Map */}
        <div className="md:w-1/2 md:mt-4">
          <iframe
            title={`${institutionInfo?.name || "Institution"} Map`}
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1835.9331320994008!2d89.7301258!3d23.0286821!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ffc14f7efce2d3%3A0x240ad7795971e6ad!2z4Kao4Kec4Ka-4KaX4Ka-4Kak4Ka_IOCmruCmueCmvuCmrOCmv-CmpuCnjeCmr-CmvuCmsuCnn-ClpCAoIE5hcmFnYXRpIENvbGxhZ2Up!5e0!3m2!1sen!2sbd!4v1755755192930!5m2!1sen!2sbd"
            width="100%"
            height="200"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-md"
          ></iframe>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-400 mt-2">
        <div className="max-w-6xl mx-auto px-4 py-2 text-center text-xs text-gray-300">
          <p>
            © 2025 {institutionInfo.name}, {institutionInfo.address}. All rights
            reserved.
            <span className="mx-2">|</span>
            Powered by{" "}
            <a
              href="https://www.utshabtech.com.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:underline"
            >
              Utshab Technology Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
