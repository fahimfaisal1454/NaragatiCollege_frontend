import { useEffect, useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import AxiosInstance from "../../../components/AxiosInstance";
import Select from "react-select";

const AddClass = () => {
  const [classes, setClasses] = useState([]);
  const [filteredClasses, setFilteredClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [searchValue, setSearchValue] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editClassId, setEditClassId] = useState(null);
  const [editClassName, setEditClassName] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await AxiosInstance.get("classes/");
      setClasses(response.data);
      setFilteredClasses(response.data);
    } catch (error) {
      console.error(error);
      toast.error("❌ শ্রেণির তালিকা লোড করতে ব্যর্থ হয়েছে");
    }
  };

  // Add Class
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AxiosInstance.post("classes/", { name: className });
      toast.success("✅ শ্রেণি সফলভাবে যোগ করা হয়েছে!");
      setClassName("");
      setModalOpen(false);
      fetchClasses();
    } catch (error) {
      console.error(error);
      toast.error("❌ শ্রেণি যোগ করতে ব্যর্থ হয়েছে");
    }
  };

  // Delete Class
  const handleDelete = async (id) => {
    if (!window.confirm("আপনি কি নিশ্চিত যে মুছে ফেলতে চান?")) return;
    try {
      await AxiosInstance.delete(`classes/${id}/`);
      toast.success("🗑️ সফলভাবে মুছে ফেলা হয়েছে!");
      fetchClasses();
    } catch (error) {
      console.error(error);
      toast.error("❌ মুছে ফেলতে ব্যর্থ হয়েছে");
    }
  };

  // Open Edit Modal
  const openEditModal = (cls) => {
    setEditClassId(cls.id);
    setEditClassName(cls.name);
    setEditModalOpen(true);
  };

  // Update Class
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await AxiosInstance.put(`classes/${editClassId}/`, { name: editClassName });
      toast.success("✏️ শ্রেণি সফলভাবে আপডেট হয়েছে!");
      setEditModalOpen(false);
      fetchClasses();
    } catch (error) {
      console.error(error);
      toast.error("❌ আপডেট করতে ব্যর্থ হয়েছে");
    }
  };

  // Search
  const handleSearch = (selected) => {
    setSearchValue(selected);
    if (selected) {
      setFilteredClasses(classes.filter((cls) => cls.name === selected.value));
    } else {
      setFilteredClasses(classes);
    }
    setCurrentPage(1);
  };

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredClasses.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredClasses.length / itemsPerPage);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Toaster position="top-center" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
        {/* Search */}
        <div className="w-full md:w-1/3">
          <Select
            options={classes.map((cls) => ({ value: cls.name, label: cls.name }))}
            isClearable
            placeholder="🔍 শ্রেণি খুঁজুন..."
            value={searchValue}
            onChange={handleSearch}
          />
        </div>

        {/* Add Button */}
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-950 hover:bg-blue-800 text-white px-5 py-2 rounded-lg font-semibold shadow-md transition"
        >
          ➕ শ্রেণি যোগ করুন
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse shadow-md rounded-lg overflow-hidden">
          <thead className="bg-blue-950 text-center text-white text-sm font-semibold">
            <tr>
              <th className="px-4 py-2 text-center font-semibold">ক্রমিক</th>
              <th className="px-4 py-2 text-center font-semibold">শ্রেণির নাম</th>
              <th className="px-4 py-2 text-center font-semibold">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length > 0 ? (
              currentItems.map((cls, index) => (
                <tr key={cls.id} className="hover:bg-blue-50 transition border-b border-gray-200">
                  <td className="px-4 py-2 text-center">{indexOfFirstItem + index + 1}</td>
                  <td className="px-4 py-2 text-center font-medium">{cls.name}</td>
                  <td className="px-4 py-2 text-center space-x-2">
                    <button
                      onClick={() => openEditModal(cls)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg shadow-sm transition"
                    >
                      এডিট
                    </button>
                    <button
                      onClick={() => handleDelete(cls.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow-sm transition"
                    >
                      ডিলিট
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="px-4 py-6 text-center text-gray-500">
                  ⚠️ কোন শ্রেণি পাওয়া যায়নি
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filteredClasses.length > itemsPerPage && (
        <div className="flex justify-center items-center space-x-3 mt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
          >
            ◀️
          </button>
          <span className="font-medium">
            পৃষ্ঠা {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="px-4 py-2 border rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
          >
            ▶️
          </button>
        </div>
      )}

      {/* Add Modal */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center modal modal-open bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-96 p-6 relative">
            <h2 className="text-xl font-bold mb-4 text-blue-800 text-center">শ্রেণি যোগ করুন</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-2 text-black font-medium">শ্রেণির নাম</label>
                <input
                  type="text"
                  placeholder="যেমনঃ One, Two, Three"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  required
                />
              </div>
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg shadow-sm transition"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="bg-blue-950 hover:bg-blue-800 text-white px-4 py-2 rounded-lg shadow-sm transition"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center modal modal-open bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-96 p-6 relative">
            <h2 className="text-xl font-bold mb-4 text-blue-800 text-center">শ্রেণি এডিট করুন</h2>
            <form onSubmit={handleEditSubmit} className="space-y-5">
              <div>
                <label className="block mb-2 text-black font-medium">শ্রেণির নাম</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  value={editClassName}
                  onChange={(e) => setEditClassName(e.target.value)}
                  required
                />
              </div>
              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg shadow-sm transition"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="bg-blue-950 hover:bg-blue-950 text-white px-4 py-2 rounded-lg shadow-sm transition"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddClass;