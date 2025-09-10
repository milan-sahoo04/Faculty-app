import React, { useState, useEffect } from "react";
import { Plus, Search, Edit, Trash2, Filter } from "lucide-react";
import { getSessions, deleteSession } from "../services/sessionService";
import { getUsers } from "../services/userService";
import { getCategories } from "../services/categoryService";
import SessionForm from "../forms/SessionForm";
import { formatDate, formatTime, calculateDuration } from "../utils/helpers";
import toast from "react-hot-toast";

const Sessions = () => {
  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [filters, setFilters] = useState({
    faculty: "",
    batch: "",
    category: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterSessions();
  }, [sessions, searchTerm, filters]);

  const loadData = async () => {
    try {
      const [sessionsData, usersData, categoriesData] = await Promise.all([
        getSessions(),
        getUsers(),
        getCategories(),
      ]);

      setSessions(sessionsData);
      setUsers(usersData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Error loading data:", error);
      toast.error("Failed to load sessions");
    } finally {
      setLoading(false);
    }
  };

  const filterSessions = () => {
    let filtered = sessions;

    if (searchTerm) {
      filtered = filtered.filter((session) => {
        const faculty = users.find((u) => u.id === session.facultyId);
        return (
          faculty?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          session.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          session.batch?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
    }

    if (filters.faculty) {
      filtered = filtered.filter(
        (session) => session.facultyId === filters.faculty
      );
    }

    if (filters.batch) {
      filtered = filtered.filter((session) => session.batch === filters.batch);
    }

    if (filters.category) {
      filtered = filtered.filter(
        (session) => session.category === filters.category
      );
    }

    setFilteredSessions(filtered);
  };

  const handleEdit = (session) => {
    setEditingSession(session);
    setShowForm(true);
  };

  const handleDelete = async (sessionId) => {
    if (!window.confirm("Are you sure you want to delete this session?")) {
      return;
    }

    try {
      await deleteSession(sessionId);
      await loadData();
      toast.success("Session deleted successfully");
    } catch (error) {
      console.error("Error deleting session:", error);
      toast.error("Failed to delete session");
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingSession(null);
    loadData();
  };

  const getFacultyName = (facultyId) => {
    const faculty = users.find((u) => u.id === facultyId);
    return faculty ? faculty.name : "Unknown";
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-12 bg-gray-200 rounded"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Session Management
          </h1>
          <p className="text-gray-600">Track and manage faculty sessions</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Session</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search sessions by faculty, subject, or batch..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filters.faculty}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, faculty: e.target.value }))
                }
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Faculty</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, category: e.target.value }))
                }
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Faculty
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Date & Time
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Subject
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Batch
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Category
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Duration
                </th>
                <th className="text-left py-3 px-6 font-medium text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSessions.map((session) => (
                <tr key={session.id} className="hover:bg-gray-50">
                  <td className="py-4 px-6">
                    <div>
                      <p className="font-medium text-gray-900">
                        {getFacultyName(session.facultyId)}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <p className="text-sm text-gray-900">
                        {formatDate(session.date)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatTime(session.startTime)} -{" "}
                        {formatTime(session.endTime)}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <p className="text-sm text-gray-900">
                      {session.subject || "N/A"}
                    </p>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {session.batch}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {session.category}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-900">
                      {calculateDuration(session.startTime, session.endTime)}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEdit(session)}
                        className="p-1 text-gray-500 hover:text-indigo-600 rounded"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(session.id)}
                        className="p-1 text-gray-500 hover:text-red-600 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredSessions.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No sessions found
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <SessionForm
          session={editingSession}
          users={users}
          categories={categories}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
};

export default Sessions;
