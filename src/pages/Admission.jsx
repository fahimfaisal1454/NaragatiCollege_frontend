import React from "react";

export default function Admission() {
  return (
    <div className="bg-gray-50 px-4 py-8 md:px-12 lg:px-24">
      <h1 className="text-3xl md:text-3xl font-bold text-left text-[#0A3B68] mb-6">
        ভর্তি তথ্য - আমিনা আহমেদ গোপালপুর তালবাড়ীয়া মডেল মাধ্যমিক বালিকা বিদ্যালয়
      </h1>

      <section className="bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-[#0A3B68] mb-4 text-left">
          সরকারি মাধ্যমিক বিদ্যালয়ে ভর্তি প্রক্রিয়ার নীতি (২০২৫ শিক্ষাবর্ষ)
        </h2>
        <ul className="list-disc list-inside text-gray-800 space-y-2 text-left">
          <li>
            ভর্তি আবেদন সম্পূর্ণ <strong>অনলাইনে</strong> করতে হবে, স্কুল থেকে কোন ফরম বিতরণ করা হবে না।
          </li>
          <li>
            আবেদন গ্রহণ শুরু: <strong>১২ নভেম্বর, সকাল ১১টা</strong> থেকে{" "}
            <strong>৩০ নভেম্বর, বিকাল ৫টা</strong> পর্যন্ত।
          </li>
          <li>
            আবেদন ফি: <strong>১১০ টাকা</strong>, যা শুধুমাত্র{" "}
            <strong>Teletalk প্রিপেইড মোবাইল থেকে SMS</strong> এর মাধ্যমে প্রদান করতে হবে।
          </li>
          <li>
            আবেদন শেষে স্কুল নির্ধারণের জন্য চলে{" "}
            <strong>লটারি ভিত্তিক দৈবচয়ন পদ্ধতি</strong>।
          </li>
          <li>
            প্রার্থীরা আবেদন করার সময় সর্বোচ্চ{" "}
            <strong>৫টি বিদ্যালয়ের পছন্দ</strong> নির্ধারণ করতে পারবেন।
          </li>
          <li>
            বয়সসীমা (প্রথম শ্রেণি): প্রার্থীর বয়স সর্বনিম্ন{" "}
            <strong>৫ বছর (১ জানুয়ারি ২০২০ জন্ম)</strong> এবং সর্বোচ্চ{" "}
            <strong>৭ বছর (৩১ ডিসেম্বর ২০১৭ জন্ম)</strong> হতে হবে।
          </li>
          <li>
            শিক্ষক/কর্মচারীর সন্তানদের জন্য আসন সংরক্ষণ থাকবে; প্রক্রিয়া{" "}
            <strong>স্বয়ংক্রিয়ভাবে</strong> পরিচালিত হয়, তাদের আলাদা আবেদন করতে হয় না।
          </li>
        </ul>
      </section>
    </div>
  );
}
