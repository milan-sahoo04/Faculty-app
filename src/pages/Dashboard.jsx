import React, { useState, useEffect } from "react";
import { Users, Calendar, BarChart3, Clock } from "lucide-react";
import { getUsers } from "../services/userService";
import { getSessions } from "../services/sessionService";
import { formatDate, formatTime, calculateDuration } from "../utils/helpers";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalFaculty: 0,
    totalSessions: 0,
    todaySessions: 0,
    totalHours: 0,
  });
  const [recentSessions, setRecentSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [users, sessions] = await Promise.all([getUsers(), getSessions()]);

      const today = new Date().toDateString();
      const todaySessions = sessions.filter(
        (session) =>
          new Date(session.date.seconds * 1000).toDateString() === today
      );

      const totalHours = sessions.reduce((acc, session) => {
        if (session.startTime && session.endTime) {
          const start = new Date(`2000-01-01 ${session.startTime}`);
          const end = new Date(`2000-01-01 ${session.endTime}`);
          const diff = end - start;
          return acc + diff / 3600000; // Convert to hours
        }
        return acc;
      }, 0);

      setStats({
        totalFaculty: users.length,
        totalSessions: sessions.length,
        todaySessions: todaySessions.length,
        totalHours: Math.round(totalHours),
      });

      setRecentSessions(sessions.slice(0, 5));
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}
        >
          {Icon ? <Icon className="w-6 h-6 text-white" /> : null}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-200 h-32 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of faculty management system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Users}
          title="Total Faculty"
          value={stats.totalFaculty}
          color="bg-blue-600"
        />
        <StatCard
          icon={Calendar}
          title="Total Sessions"
          value={stats.totalSessions}
          color="bg-green-600"
        />
        <StatCard
          icon={BarChart3}
          title="Today's Sessions"
          value={stats.todaySessions}
          color="bg-purple-600"
        />
        <StatCard
          icon={Clock}
          title="Total Hours"
          value={stats.totalHours}
          color="bg-indigo-600"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Sessions
          </h2>
          <p className="text-gray-600">Latest session activities</p>
        </div>
        <div className="p-6">
          {recentSessions.length > 0 ? (
            <div className="space-y-4">
              {recentSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {session.subject || "Session"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {formatDate(session.date)} •{" "}
                      {formatTime(session.startTime)} -{" "}
                      {formatTime(session.endTime)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {session.batch} • {session.category}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {calculateDuration(session.startTime, session.endTime)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No sessions found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
