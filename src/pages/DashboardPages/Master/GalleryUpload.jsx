import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import AxiosInstance from "../../../components/AxiosInstance";
import { useNavigate } from "react-router-dom";

export default function GalleryUpload() {
  const [galleryItems, setGalleryItems] = useState([
    { image: null, caption: "", preview: null },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (index, field, value) => {
    const newItems = [...galleryItems];

    if (field === "image") {
      newItems[index][field] = value;
      newItems[index].preview = value ? URL.createObjectURL(value) : null;
    } else {
      newItems[index][field] = value;
    }

    setGalleryItems(newItems);
  };

  const handleAdd = () => {
    if (galleryItems.length < 4) {
      setGalleryItems([
        ...galleryItems,
        { image: null, caption: "", preview: null },
      ]);
    } else {
      toast.error("সর্বোচ্চ ৪টি ছবি আপলোড করা যাবে!");
    }
  };

  const handleRemove = (index) => {
    if (galleryItems.length > 1) {
      const newItems = galleryItems.filter((_, i) => i !== index);
      setGalleryItems(newItems);
    } else {
      toast.error("অন্তত ১টি ছবি আপলোড করতে হবে!");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validItems = galleryItems.filter((item) => item.image);

    if (validItems.length === 0) {
      toast.error("অন্তত ১টি ছবি আপলোড করুন!");
      setIsSubmitting(false);
      return;
    }

    try {
      for (const item of validItems) {
        const formData = new FormData();
        formData.append("image", item.image);
        formData.append("caption", item.caption || "");

        await AxiosInstance.post("gallery/", formData);
      }

      toast.success("গ্যালারি সফলভাবে আপলোড হয়েছে!");
      setGalleryItems([{ image: null, caption: "", preview: null }]);
    } catch (error) {
      console.error("❌ Upload failed:", error);
      toast.error("আপলোড ব্যর্থ হয়েছে!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Toaster position="top-center" />
      <form
        onSubmit={handleSubmit}
        className="space-y-6 p-6 max-w-3xl mx-auto bg-white rounded-lg shadow-md"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">🖼️ গ্যালারি আপলোড</h2>
          <a
            onClick={() => navigate("/dashboard/gallery-list")}
            className="inline-block bg-[#0A1A43] text-white text-sm px-4 py-2 rounded hover:bg-[#083052] transition cursor-pointer"
          >
            📁 গ্যালারি তালিকা
          </a>
        </div>

        <div className="space-y-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 p-4 rounded-lg space-y-4"
            >
              <div className="flex items-center" r>
                <div className="flex flex-col md:flex-row gap-4 items-start">
                  {/* Image preview */}
                  {item.preview && (
                    <div className="text-center">
                      <img
                        src={item.preview}
                        alt={`Preview ${index + 1}`}
                        className="w-16 h-16 object-cover rounded border border-gray-200 mx-auto"
                      />
                      <p className="mt-1 text-xs text-gray-500">
                        Size: {(item.image.size / (1024 * 1024)).toFixed(2)}MB
                      </p>
                    </div>
                  )}

                  {/* Image Input */}
                  <div className="flex-1">
                    <label
                      htmlFor={`image-${index}`}
                      className="block text-sm text-gray-500 mb-1"
                    >
                      ছবি {index + 1}
                    </label>
                    <input
                      id={`image-${index}`}
                      type="file"
                      accept="image/jpeg, image/png, image/jpg, image/webp"
                      onChange={(e) =>
                        handleChange(index, "image", e.target.files[0])
                      }
                      className="block w-full px-5 py-1 text-gray-700 placeholder-gray-400/70 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40 file:bg-gray-200 file:text-gray-700 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-full"
                      required={index === 0}
                    />
                    <p className="mt-1 text-xs text-gray-500">
                     (JPEG, PNG, JPEG, WEBP)
                    </p>
                  </div>

                  {/* Caption Input */}
                  <div className="flex-1">
                    <label
                      htmlFor={`caption-${index}`}
                      className="block text-sm text-gray-500 mb-1"
                    >
                      ক্যাপশন
                    </label>
                    <input
                      id={`caption-${index}`}
                      type="text"
                      placeholder="ছবির বর্ণনা লিখুন"
                      value={item.caption}
                      onChange={(e) =>
                        handleChange(index, "caption", e.target.value)
                      }
                      className="block w-full px-5 py-1.5 text-gray-700 placeholder-gray-400/70 bg-white border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40"
                    />
                  </div>
                </div>

                {/* Remove Button */}
                {galleryItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="px-3 py-2 text-red-500 hover:text-red-700 text-sm font-medium flex items-center whitespace-nowrap"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    মুছুন
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          {galleryItems.length < 6 && (
            <button
              type="button"
              onClick={handleAdd}
              className="flex items-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors"
              disabled={isSubmitting}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              আরো ছবি যোগ করুন
            </button>
          )}

          <button
            type="submit"
            className="flex items-center px-4 py-2 bg-blue-950 hover:bg-blue-800 text-white text-sm font-medium rounded-lg transition-colors"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                আপলোড হচ্ছে...
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                গ্যালারি আপলোড করুন
              </>
            )}
          </button>
        </div>
      </form>
    </>
  );
}
