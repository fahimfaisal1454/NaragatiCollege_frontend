import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import AxiosInstance from "../../../components/AxiosInstance";

export default function GalleryList() {
  const [gallery, setGallery] = useState([]);
  const [editItemId, setEditItemId] = useState(null);
  const [editForm, setEditForm] = useState({ caption: "", image: null });

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const res = await AxiosInstance.get("gallery/");
      setGallery(res.data);
    } catch (err) {
      toast.error("গ্যালারি লোড ব্যর্থ হয়েছে!");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("আপনি কি এই ছবি মুছে ফেলতে চান?")) return;

    try {
      await AxiosInstance.delete(`gallery/${id}/`);
      toast.success("ছবি সফলভাবে মুছে ফেলা হয়েছে!");
      fetchGallery();
    } catch (err) {
      toast.error("ছবি মুছে ফেলা যায়নি!");
      console.error(err);
    }
  };

  const handleEditClick = (item) => {
    setEditItemId(item.id);
    setEditForm({ caption: item.caption || "", image: null });
  };

  const handleEditChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setEditForm((prev) => ({ ...prev, image: files[0] }));
    } else {
      setEditForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdate = async (id) => {
    try {
      const formData = new FormData();
      formData.append("caption", editForm.caption);
      if (editForm.image) {
        formData.append("image", editForm.image);
      }

      await AxiosInstance.patch(`gallery/${id}/`, formData);

      toast.success("ছবি সফলভাবে হালনাগাদ হয়েছে!");
      setEditItemId(null);
      fetchGallery();
    } catch (err) {
      toast.error("ছবি আপডেট ব্যর্থ হয়েছে!");
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">📸 গ্যালারির তালিকা</h2>

      {gallery.length === 0 ? (
        <p className="text-gray-600">কোনো ছবি পাওয়া যায়নি।</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="border rounded shadow-sm p-3 flex flex-col items-center"
            >
              <img
                src={item.image}
                alt={item.caption || "Gallery Item"}
                className="w-full h-24 object-cover rounded mb-3"
              />

              {editItemId === item.id ? (
                <>
                  <input
                    type="text"
                    name="caption"
                    value={editForm.caption}
                    onChange={handleEditChange}
                    className="border rounded px-2 py-1 text-sm w-full mb-2"
                    placeholder="Enter caption"
                  />
                  <input
                    type="file"
                    name="image"
                    accept="image/PNG, image/JPG, image/JPEG, image/WEBP"
                    onChange={handleEditChange}
                    className="text-sm mb-2"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdate(item.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                    >
                      সংরক্ষণ
                    </button>
                    <button
                      onClick={() => setEditItemId(null)}
                      className="bg-gray-400 text-white px-3 py-1 rounded text-sm"
                    >
                      বাতিল
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-700 mb-2">
                    {item.caption || "No caption"}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      সম্পাদনা
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      ডিলিট
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
