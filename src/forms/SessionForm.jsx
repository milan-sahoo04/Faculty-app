import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { createSession, updateSession } from "../services/sessionService";
import { createCategory } from "../services/categoryService";
import toast from "react-hot-toast";

const SessionForm = ({ session, users, categories, onClose }) => {
  const [formData, setFormData] = useState({
    facultyId: "",
    date: "",
    startTime: "",
    endTime: "",
    subject: "",
    batch: "",
    category: "",
    client: "",
    customCategory: "",
    customBatch: "",
    customClient: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [showCustomBatch, setShowCustomBatch] = useState(false);
  const [showCustomClient, setShowCustomClient] = useState(false);

  const batchCategories = categories.filter((c) => c.type === "batch");
  const sessionCategories = categories.filter((c) => c.type === "session");
  const clientCategories = categories.filter((c) => c.type === "client");

  useEffect(() => {
    if (session) {
      const sessionDate = session.date?.toDate
        ? session.date.toDate()
        : new Date(session.date);
      setFormData({
        facultyId: session.facultyId || "",
        date: sessionDate.toISOString().split("T")[0],
        startTime: session.startTime || "",
        endTime: session.endTime || "",
        subject: session.subject || "",
        batch: session.batch || "",
        category: session.category || "",
        client: session.client || "",
        customCategory: "",
        customBatch: "",
        customClient: "",
      });
    }
  }, [session]);

  const validate = () => {
    const newErrors = {};

    if (!formData.facultyId) newErrors.facultyId = "Faculty is required";
    if (!formData.date) newErrors.date = "Date is required";
    if (!formData.startTime) newErrors.startTime = "Start time is required";
    if (!formData.endTime) newErrors.endTime = "End time is required";

    if (formData.startTime && formData.endTime) {
      const start = new Date(`2000-01-01 ${formData.startTime}`);
      const end = new Date(`2000-01-01 ${formData.endTime}`);
      if (end <= start) {
        newErrors.endTime = "End time must be after start time";
      }
    }

    if (!formData.batch && !formData.customBatch) {
      newErrors.batch = "Batch is required";
    }

    if (!formData.category && !formData.customCategory) {
      newErrors.category = "Category is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      // Handle custom categories
      let batchValue = formData.batch;
      let categoryValue = formData.category;
      let clientValue = formData.client;

      if (formData.customBatch) {
        await createCategory({ name: formData.customBatch, type: "batch" });
        batchValue = formData.customBatch;
      }

      if (formData.customCategory) {
        await createCategory({
          name: formData.customCategory,
          type: "session",
        });
        categoryValue = formData.customCategory;
      }

      if (formData.customClient) {
        await createCategory({ name: formData.customClient, type: "client" });
        clientValue = formData.customClient;
      }

      const sessionData = {
        facultyId: formData.facultyId,
        date: new Date(formData.date),
        startTime: formData.startTime,
        endTime: formData.endTime,
        subject: formData.subject,
        batch: batchValue,
        category: categoryValue,
        client: clientValue,
      };

      if (session) {
        await updateSession(session.id, sessionData);
        toast.success("Session updated successfully");
      } else {
        await createSession(sessionData);
        toast.success("Session created successfully");
      }
      onClose();
    } catch (error) {
      console.error("Error saving session:", error);
      toast.error("Failed to save session");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            {session ? "Edit Session" : "Add New Session"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Faculty *
              </label>
              <select
                value={formData.facultyId}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    facultyId: e.target.value,
                  }))
                }
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                  errors.facultyId ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select Faculty</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
              {errors.facultyId && (
                <p className="text-red-500 text-xs mt-1">{errors.facultyId}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, date: e.target.value }))
                }
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                  errors.date ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.date && (
                <p className="text-red-500 text-xs mt-1">{errors.date}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time *
              </label>
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    startTime: e.target.value,
                  }))
                }
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                  errors.startTime ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.startTime && (
                <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time *
              </label>
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, endTime: e.target.value }))
                }
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                  errors.endTime ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.endTime && (
                <p className="text-red-500 text-xs mt-1">{errors.endTime}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, subject: e.target.value }))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Enter subject/topic"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Batch *
            </label>
            <select
              value={formData.batch}
              onChange={(e) => {
                if (e.target.value === "others") {
                  setShowCustomBatch(true);
                  setFormData((prev) => ({ ...prev, batch: "" }));
                } else {
                  setShowCustomBatch(false);
                  setFormData((prev) => ({
                    ...prev,
                    batch: e.target.value,
                    customBatch: "",
                  }));
                }
              }}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.batch ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Select Batch</option>
              {batchCategories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
              <option value="others">Others (specify)</option>
            </select>
            {showCustomBatch && (
              <input
                type="text"
                value={formData.customBatch}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    customBatch: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mt-2"
                placeholder="Enter custom batch name"
              />
            )}
            {errors.batch && (
              <p className="text-red-500 text-xs mt-1">{errors.batch}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => {
                if (e.target.value === "others") {
                  setShowCustomCategory(true);
                  setFormData((prev) => ({ ...prev, category: "" }));
                } else {
                  setShowCustomCategory(false);
                  setFormData((prev) => ({
                    ...prev,
                    category: e.target.value,
                    customCategory: "",
                  }));
                }
              }}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                errors.category ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Select Category</option>
              <option value="In-House">In-House</option>
              <option value="Out-House">Out-House</option>
              {sessionCategories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
              <option value="others">Others (specify)</option>
            </select>
            {showCustomCategory && (
              <input
                type="text"
                value={formData.customCategory}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    customCategory: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mt-2"
                placeholder="Enter custom category"
              />
            )}
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client
            </label>
            <select
              value={formData.client}
              onChange={(e) => {
                if (e.target.value === "others") {
                  setShowCustomClient(true);
                  setFormData((prev) => ({ ...prev, client: "" }));
                } else {
                  setShowCustomClient(false);
                  setFormData((prev) => ({
                    ...prev,
                    client: e.target.value,
                    customClient: "",
                  }));
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">Select Client</option>
              {clientCategories.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
              <option value="others">Others (specify)</option>
            </select>
            {showCustomClient && (
              <input
                type="text"
                value={formData.customClient}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    customClient: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mt-2"
                placeholder="Enter custom client name"
              />
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? "Saving..." : session ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SessionForm;
