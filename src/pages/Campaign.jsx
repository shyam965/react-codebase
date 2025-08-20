import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useCamapigns } from "../api/queries";
import CommonTable from "../components/CommonTable";
import Tabs from "../components/Tabs";
import Modal from "../components/Modal";
import { Plus } from "lucide-react";
import { useForm } from "react-hook-form";

const Campaign = () => {
  const { isLoading, error } = useCamapigns();
  const data = useSelector((state) => state.campaign.data);

  const [activeTab, setActiveTab] = useState("profile");
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

  // Tabs configuration
  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "dashboard", label: "Dashboard" },
    { id: "settings", label: "Settings" },
    { id: "contacts", label: "Contacts" },
  ];

  // Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "User",
      status: "Active",
    },
  });

  const handleAddUser = () => setIsAddUserModalOpen(true);
  const handleCloseModal = () => setIsAddUserModalOpen(false);

  const handleUserSubmit = async (userData) => {
    try {
      console.log("New user data:", userData);
      alert(`User added: ${userData.name}`);
      setIsAddUserModalOpen(false);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const onFormSubmit = async (data) => {
    await handleUserSubmit(data);
    reset();
  };

  // Table columns
  const columns = [
    { header: "Title", accessor: "title" },
    { header: "Code", accessor: "code" },
    { header: "Type", accessor: "type" },
    { header: "Section", accessor: "section_name" },
    { header: "Host", accessor: "hostname" },
    { header: "Host Email", accessor: "hostemail" },
    { header: "City", accessor: "city" },
    { header: "Country", accessor: "country" },
    {
      header: "Verified",
      accessor: "is_verified",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {value ? "Verified" : "Not Verified"}
        </span>
      ),
    },
    {
      header: "Banner",
      accessor: "banner",
      render: (url) => (
        <img src={url} alt="Banner" className="w-16 h-10 object-cover rounded" />
      ),
    },
    {
      header: "Trailer",
      accessor: "trailer_url",
      render: (url) => (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          Watch
        </a>
      ),
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      {/* Tabs */}
      <Tabs tabs={tabs} defaultTab="profile" onChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === "dashboard" && (
        <CommonTable
          columns={columns}
          data={data?.data || []}
          title="Campaign"
          headerActions={
            <button
              onClick={handleAddUser}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-4 h-4" />
              Add User
            </button>
          }
        />
      )}

      {activeTab === "profile" && (
        <div className="p-6 bg-white rounded-lg shadow">Profile Content</div>
      )}
      {activeTab === "settings" && (
        <div className="p-6 bg-white rounded-lg shadow">Settings Content</div>
      )}
      {activeTab === "contacts" && (
        <div className="p-6 bg-white rounded-lg shadow">Contacts Content</div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isAddUserModalOpen}
        onClose={handleCloseModal}
        size="2xl"
        title="Add New User"
      >
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Full Name *</label>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>
            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>
            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-2">Phone *</label>
              <input
                type="tel"
                {...register("phone", { required: "Phone is required" })}
                className="w-full px-3 py-2 border rounded-lg"
              />
              {errors.phone && (
                <p className="text-sm text-red-600">{errors.phone.message}</p>
              )}
            </div>
            {/* Role */}
            <div>
              <label className="block text-sm font-medium mb-2">Role</label>
              <select {...register("role")} className="w-full px-3 py-2 border rounded-lg">
                <option value="User">User</option>
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Manager">Manager</option>
              </select>
            </div>
            {/* Status */}
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select {...register("status")} className="w-full px-3 py-2 border rounded-lg">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              onClick={handleCloseModal}
              className="px-4 py-2 bg-gray-100 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              {isSubmitting ? "Adding..." : "Add User"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Campaign;
