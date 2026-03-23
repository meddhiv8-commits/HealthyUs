import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Admin = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [giveaways, setGiveaways] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterTier, setFilterTier] = useState("");
  const [showAddGiveaway, setShowAddGiveaway] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [newGiveaway, setNewGiveaway] = useState({
    title: "",
    description: "",
    prize: "",
    endDate: "",
  });

  if (!userInfo || userInfo.role !== "Admin") {
    return <Navigate to="/" replace />;
  }

  // Fetch dashboard stats
  const fetchDashboardStats = async () => {
    try {
      const res = await fetch("/api/admin/stats", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      const data = await res.json();
      setStats(data);
    } catch (err) {
      setError("Failed to load stats");
      console.error(err);
    }
  };

  // Fetch users
  const fetchUsers = async () => {
    try {
      let url = "/api/admin/users";
      const params = new URLSearchParams();
      if (searchTerm) params.append("search", searchTerm);
      if (filterTier) params.append("tier", filterTier);
      if (params.toString()) url += "?" + params.toString();

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      const data = await res.json();
      setUsers(data.users);
    } catch (err) {
      setError("Failed to load users");
      console.error(err);
    }
  };

  // Fetch subscriptions
  const fetchSubscriptions = async () => {
    try {
      const res = await fetch("/api/admin/subscriptions", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      const data = await res.json();
      setSubscriptions(data.subscriptions);
    } catch (err) {
      setError("Failed to load subscriptions");
      console.error(err);
    }
  };

  // Fetch giveaways
  const fetchGiveaways = async () => {
    try {
      const res = await fetch("/api/admin/giveaways", {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });
      const data = await res.json();
      setGiveaways(data);
    } catch (err) {
      setError("Failed to load giveaways");
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab === "dashboard") {
      fetchDashboardStats();
    } else if (activeTab === "users") {
      fetchUsers();
    } else if (activeTab === "subscriptions") {
      fetchSubscriptions();
    } else if (activeTab === "giveaways") {
      fetchGiveaways();
    }
    setLoading(false);
  }, [activeTab, searchTerm, filterTier]);

  // Update user tier
  const handleUpdateTier = async (userId, newTier) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/tier`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: JSON.stringify({ tier: newTier }),
      });
      if (res.ok) {
        fetchUsers();
        setEditingUser(null);
      }
    } catch (err) {
      setError("Failed to update user tier");
      console.error(err);
    }
  };

  // Delete user
  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const res = await fetch(`/api/admin/users/${userId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        if (res.ok) {
          fetchUsers();
        }
      } catch (err) {
        setError("Failed to delete user");
        console.error(err);
      }
    }
  };

  // Add giveaway
  const handleAddGiveaway = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/giveaways", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: JSON.stringify(newGiveaway),
      });
      if (res.ok) {
        setNewGiveaway({ title: "", description: "", prize: "", endDate: "" });
        setShowAddGiveaway(false);
        fetchGiveaways();
      }
    } catch (err) {
      setError("Failed to create giveaway");
      console.error(err);
    }
  };

  // Delete giveaway
  const handleDeleteGiveaway = async (giveawayId) => {
    if (window.confirm("Delete this giveaway?")) {
      try {
        const res = await fetch(`/api/admin/giveaways/${giveawayId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        if (res.ok) {
          fetchGiveaways();
        }
      } catch (err) {
        setError("Failed to delete giveaway");
        console.error(err);
      }
    }
  };

  return (
    <div className="flex-1 container mx-auto p-6 max-w-7xl overflow-y-auto">
      <header className="mb-8 mt-4 border-b border-gray-700 pb-4">
        <h1 className="text-4xl font-bold text-red-400">Admin Control Panel</h1>
        <p className="text-gray-400 mt-1">
          Manage users, subscriptions, and platform features
        </p>
      </header>

      {error && (
        <div className="mb-4 p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400">
          {error}
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["dashboard", "users", "subscriptions", "giveaways"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === tab
                ? "bg-red-500 text-white"
                : "bg-gray-700/50 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* DASHBOARD TAB */}
      {activeTab === "dashboard" && stats && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-gray-400 text-sm font-medium mb-2">
                Total Users
              </h3>
              <p className="text-3xl font-bold text-white">
                {stats.stats.totalUsers}
              </p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-gray-400 text-sm font-medium mb-2">
                VIP Users
              </h3>
              <p className="text-3xl font-bold text-accent">
                {stats.stats.vipUsers}
              </p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-gray-400 text-sm font-medium mb-2">
                Free Users
              </h3>
              <p className="text-3xl font-bold text-blue-400">
                {stats.stats.freeUsers}
              </p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-gray-400 text-sm font-medium mb-2">
                Active Subscriptions
              </h3>
              <p className="text-3xl font-bold text-green-400">
                {stats.stats.activeSubscriptions}
              </p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-gray-400 text-sm font-medium mb-2">
                Total Workouts
              </h3>
              <p className="text-3xl font-bold text-purple-400">
                {stats.stats.totalWorkouts}
              </p>
            </div>
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-gray-400 text-sm font-medium mb-2">
                Nutrition Plans
              </h3>
              <p className="text-3xl font-bold text-orange-400">
                {stats.stats.totalNutritionPlans}
              </p>
            </div>
          </div>

          {/* Recent Users */}
          {stats.recentUsers?.length > 0 && (
            <div className="glass-panel p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-4 border-b border-gray-600 pb-2">
                Recent Users
              </h3>
              <div className="space-y-2">
                {stats.recentUsers.map((user) => (
                  <div
                    key={user._id}
                    className="flex items-center justify-between py-2 px-3 bg-gray-800/30 rounded"
                  >
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-400">{user.email}</p>
                    </div>
                    <span
                      className={`text-sm font-medium ${user.tier === "VIP" ? "text-accent" : "text-gray-400"}`}
                    >
                      {user.tier}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* USERS TAB */}
      {activeTab === "users" && (
        <div className="space-y-4">
          <div className="flex gap-3 flex-wrap">
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <select
              value={filterTier}
              onChange={(e) => setFilterTier(e.target.value)}
              className="px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">All Tiers</option>
              <option value="VIP">VIP</option>
              <option value="Free">Free</option>
            </select>
          </div>

          <div className="glass-panel p-6 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gray-600">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Email</th>
                  <th className="pb-3 font-medium">Tier</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="border-t border-gray-700/50 hover:bg-white/5 transition"
                  >
                    <td className="py-3">{user.name}</td>
                    <td className="py-3 text-gray-300">{user.email}</td>
                    <td className="py-3">
                      <span
                        className={`font-bold ${user.tier === "VIP" ? "text-accent" : "text-gray-400"}`}
                      >
                        {user.tier}
                      </span>
                    </td>
                    <td className="py-3 space-x-2">
                      {editingUser === user._id ? (
                        <div className="flex gap-1">
                          <button
                            onClick={() =>
                              handleUpdateTier(
                                user._id,
                                user.tier === "VIP" ? "Free" : "VIP",
                              )
                            }
                            className="px-2 py-1 bg-green-600 hover:bg-green-700 rounded transition text-xs"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setEditingUser(null)}
                            className="px-2 py-1 bg-gray-600 hover:bg-gray-700 rounded transition text-xs"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => setEditingUser(user._id)}
                            className="text-blue-400 hover:underline text-xs"
                          >
                            Toggle Tier
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user._id)}
                            className="text-red-400 hover:underline text-xs"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUBSCRIPTIONS TAB */}
      {activeTab === "subscriptions" && (
        <div className="glass-panel p-6 rounded-xl overflow-x-auto">
          <h3 className="text-xl font-bold mb-4 border-b border-gray-600 pb-2">
            Active Subscriptions
          </h3>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-gray-600">
                <th className="pb-3 font-medium">User</th>
                <th className="pb-3 font-medium">Plan</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">End Date</th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((sub) => (
                <tr
                  key={sub._id}
                  className="border-t border-gray-700/50 hover:bg-white/5 transition"
                >
                  <td className="py-3">
                    <p className="font-medium">{sub.user?.name}</p>
                    <p className="text-gray-400 text-xs">{sub.user?.email}</p>
                  </td>
                  <td className="py-3">{sub.planType}</td>
                  <td className="py-3">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        sub.status === "Active"
                          ? "bg-green-900/30 text-green-400"
                          : "bg-red-900/30 text-red-400"
                      }`}
                    >
                      {sub.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-300">
                    {new Date(sub.endDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* GIVEAWAYS TAB */}
      {activeTab === "giveaways" && (
        <div className="space-y-6">
          <button
            onClick={() => setShowAddGiveaway(!showAddGiveaway)}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition"
          >
            {showAddGiveaway ? "Cancel" : "Create New Giveaway"}
          </button>

          {showAddGiveaway && (
            <form
              onSubmit={handleAddGiveaway}
              className="glass-panel p-6 rounded-xl space-y-4"
            >
              <input
                type="text"
                placeholder="Title"
                value={newGiveaway.title}
                onChange={(e) =>
                  setNewGiveaway({ ...newGiveaway, title: e.target.value })
                }
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <textarea
                placeholder="Description"
                value={newGiveaway.description}
                onChange={(e) =>
                  setNewGiveaway({
                    ...newGiveaway,
                    description: e.target.value,
                  })
                }
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <input
                type="text"
                placeholder="Prize"
                value={newGiveaway.prize}
                onChange={(e) =>
                  setNewGiveaway({ ...newGiveaway, prize: e.target.value })
                }
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <input
                type="datetime-local"
                value={newGiveaway.endDate}
                onChange={(e) =>
                  setNewGiveaway({ ...newGiveaway, endDate: e.target.value })
                }
                className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
              <button
                type="submit"
                className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
              >
                Create Giveaway
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {giveaways.map((giveaway) => (
              <div
                key={giveaway._id}
                className="glass-panel p-5 rounded-xl border border-gray-600/30"
              >
                <h4 className="text-lg font-bold text-accent mb-2">
                  {giveaway.title}
                </h4>
                <p className="text-gray-300 text-sm mb-2">
                  {giveaway.description}
                </p>
                <p className="text-sm mb-2">
                  <strong>Prize:</strong> {giveaway.prize}
                </p>
                <p className="text-sm text-gray-400 mb-3">
                  <strong>Ends:</strong>{" "}
                  {new Date(giveaway.endDate).toLocaleDateString()}
                </p>
                <p className="text-xs mb-4">
                  <strong>Participants:</strong>{" "}
                  {giveaway.participants?.length || 0}
                </p>
                <button
                  onClick={() => handleDeleteGiveaway(giveaway._id)}
                  className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
