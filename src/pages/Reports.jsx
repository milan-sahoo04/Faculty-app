import React, { useState, useEffect } from "react";
import { Search, Download, Filter, Calendar } from "lucide-react";
import { getSessionsByDateRange } from "../services/sessionService";
import { getUsers } from "../services/userService";
import { getCategories } from "../services/categoryService";
import { formatDate, formatTime, calculateDuration } from "../utils/helpers";
import toast from "react-hot-toast";

const Reports = () => {
  const [sessions, setSessions] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    faculty: "",
    batch: "",
    category: "",
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [usersData, categoriesData] = await Promise.all([
        getUsers(),
        getCategories(),
      ]);

      setUsers(usersData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Error loading initial data:", error);
      toast.error("Failed to load filter options");
    }
  };

  const handleSearch = async () => {
    if (!filters.startDate || !filters.endDate) {
      toast.error("Please select start and end dates");
      return;
    }

    setLoading(true);
    try {
      const startDate = new Date(filters.startDate);
      const endDate = new Date(filters.endDate);

      const searchFilters = {};
      if (filters.faculty) searchFilters.facultyId = filters.faculty;
      if (filters.batch) searchFilters.batch = filters.batch;
      if (filters.category) searchFilters.category = filters.category;

      const sessionsData = await getSessionsByDateRange(
        startDate,
        endDate,
        searchFilters
      );
      setSessions(sessionsData);

      if (sessionsData.length === 0) {
        toast.info("No sessions found for the selected criteria");
      }
    } catch (error) {
      console.error("Error searching sessions:", error);
      toast.error("Failed to search sessions");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (sessions.length === 0) {
      toast.error("No data to export");
      return;
    }

    const csv = generateCSV();
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `sessions_report_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
    toast.success("Report exported successfully");
  };

  const generateCSV = () => {
    const headers = [
      "Faculty",
      "Date",
      "Start Time",
      "End Time",
      "Duration",
      "Subject",
      "Batch",
      "Category",
      "Client",
    ];
    const rows = sessions.map((session) => {
      const faculty = users.find((u) => u.id === session.facultyId);
      return [
        faculty?.name || "Unknown",
        formatDate(session.date),
        formatTime(session.startTime),
        formatTime(session.endTime),
        calculateDuration(session.startTime, session.endTime),
        session.subject || "",
        session.batch || "",
        session.category || "",
        session.client || "",
      ];
    });

    return [headers, ...rows].map((row) => row.join(",")).join("\n");
  };

  const getFacultyName = (facultyId) => {
    const faculty = users.find((u) => u.id === facultyId);
    return faculty ? faculty.name : "Unknown";
  };

  const calculateTotalHours = () => {
    return sessions
      .reduce((acc, session) => {
        if (session.startTime && session.endTime) {
          const start = new Date(`2000-01-01 ${session.startTime}`);
          const end = new Date(`2000-01-01 ${session.endTime}`);
          const diff = end - start;
          return acc + diff / 3600000;
        }
        return acc;
      }, 0)
      .toFixed(1);
  };

  const getUniqueValues = (key) => {
    return [
      ...new Set(sessions.map((session) => session[key]).filter(Boolean)),
    ];
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Reports & Analytics
        </h1>
        <p className="text-gray-600">
          Generate detailed reports on faculty sessions
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Search Filters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={filters.startDate}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, startDate: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={filters.endDate}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, endDate: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Faculty
              </label>
              <select
                value={filters.faculty}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, faculty: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Faculty</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Batch
              </label>
              <input
                type="text"
                placeholder="Enter batch name"
                value={filters.batch}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, batch: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? "Searching..." : "Search"}</span>
            </button>
            <button
              onClick={handleExport}
              disabled={sessions.length === 0}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {sessions.length > 0 && (
          <>
            <div className="p-6 border-b border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-blue-600">
                    Total Sessions
                  </p>
                  <p className="text-2xl font-bold text-blue-900">
                    {sessions.length}
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-green-600">
                    Total Hours
                  </p>
                  <p className="text-2xl font-bold text-green-900">
                    {calculateTotalHours()}
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-purple-600">
                    Unique Batches
                  </p>
                  <p className="text-2xl font-bold text-purple-900">
                    {getUniqueValues("batch").length}
                  </p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-orange-600">
                    Categories
                  </p>
                  <p className="text-2xl font-bold text-orange-900">
                    {getUniqueValues("category").length}
                  </p>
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
                      Client
                    </th>
                    <th className="text-left py-3 px-6 font-medium text-gray-500">
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sessions.map((session) => (
                    <tr key={session.id} className="hover:bg-gray-50">
                      <td className="py-4 px-6">
                        <p className="font-medium text-gray-900">
                          {getFacultyName(session.facultyId)}
                        </p>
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
                        <p className="text-sm text-gray-900">
                          {session.client || "N/A"}
                        </p>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-gray-900">
                          {calculateDuration(
                            session.startTime,
                            session.endTime
                          )}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {sessions.length === 0 && !loading && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              No sessions found. Use the filters above to search for sessions.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
