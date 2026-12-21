"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

interface Application {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  portfolio_url: string | null;
  cover_letter: string;
  resume_url: string;
  status: string;
}

const STATUS_COLORS = {
  new: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  reviewing: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  shortlisted: "bg-green-500/10 text-green-400 border-green-500/30",
  interviewed: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  hired: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  rejected: "bg-red-500/10 text-red-400 border-red-500/30",
};

export default function AdminApplicationsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterPosition, setFilterPosition] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if already authenticated in session
    const auth = sessionStorage.getItem("admin_auth");
    if (auth === "true") {
      setIsAuthenticated(true);
      fetchApplications();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD || password === "rizeeweb2024") {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      fetchApplications();
    } else {
      alert("Invalid password");
    }
  };

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filterPosition !== "all") params.append("position", filterPosition);
      if (filterStatus !== "all") params.append("status", filterStatus);

      const response = await fetch(`/api/applications?${params.toString()}`);
      const data = await response.json();

      if (response.ok) {
        setApplications(data.applications || []);
      }
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchApplications();
    }
  }, [filterPosition, filterStatus]);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch("/api/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (response.ok) {
        fetchApplications();
        if (selectedApp?.id === id) {
          setSelectedApp({ ...selectedApp, status: newStatus });
        }
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <Image src="/logo.png" alt="RIZEEWEB" width={180} height={54} className="mx-auto mb-6" />
            <h1 className="text-2xl font-[family-name:var(--font-inter)] font-semibold text-white mb-2">
              Admin Dashboard
            </h1>
            <p className="text-white/60 font-[family-name:var(--font-inter)] text-sm">
              Enter password to access applications
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
              autoFocus
            />
            <button
              type="submit"
              className="w-full bg-white text-black px-6 py-3 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#ddd] transition-colors"
            >
              Login
            </button>
          </form>

          <button
            onClick={() => router.push("/")}
            className="mt-6 text-white/40 hover:text-white text-sm font-[family-name:var(--font-inter)] transition-colors w-full text-center"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image src="/logo.png" alt="RIZEEWEB" width={150} height={45} className="object-contain" />
              <span className="text-white/40">|</span>
              <h1 className="text-xl font-[family-name:var(--font-inter)] font-semibold text-white">
                Applications Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-white/60 font-[family-name:var(--font-inter)] text-sm">
                {applications.length} total
              </span>
              <button
                onClick={() => {
                  sessionStorage.removeItem("admin_auth");
                  setIsAuthenticated(false);
                }}
                className="text-white/60 hover:text-white text-sm font-[family-name:var(--font-inter)] transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
              Filter by Position
            </label>
            <select
              value={filterPosition}
              onChange={(e) => setFilterPosition(e.target.value)}
              className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
            >
              <option value="all">All Positions</option>
              <option value="AI Front-End Developer">AI Front-End Developer</option>
              <option value="Sales Representative">Sales Representative</option>
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-[family-name:var(--font-inter)] text-white/70 mb-2">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-white/5 border border-white/20 text-white px-4 py-3 font-[family-name:var(--font-inter)] focus:outline-none focus:border-white transition-colors"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="reviewing">Reviewing</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="interviewed">Interviewed</option>
              <option value="hired">Hired</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={fetchApplications}
              disabled={loading}
              className="bg-white text-black px-6 py-3 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#ddd] transition-colors disabled:opacity-50"
            >
              {loading ? "Loading..." : "Refresh"}
            </button>
          </div>
        </div>

        {/* Applications List */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/60 font-[family-name:var(--font-inter)]">No applications found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-white/5 border border-white/10 p-6 hover:border-white/30 transition-all cursor-pointer"
                onClick={() => setSelectedApp(app)}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-[family-name:var(--font-inter)] font-semibold text-white">
                        {app.name}
                      </h3>
                      <span className={`text-xs font-[family-name:var(--font-inter)] px-3 py-1 border ${STATUS_COLORS[app.status as keyof typeof STATUS_COLORS]}`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm font-[family-name:var(--font-inter)] text-white/60">
                      <span>{app.position}</span>
                      <span>•</span>
                      <span>{app.email}</span>
                      <span>•</span>
                      <span>{app.phone}</span>
                      <span>•</span>
                      <span>{new Date(app.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={app.resume_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="bg-white/10 text-white px-4 py-2 text-xs font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-white/20 transition-colors"
                    >
                      📄 Resume
                    </a>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedApp(app);
                      }}
                      className="bg-white text-black px-4 py-2 text-xs font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#ddd] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedApp && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="bg-[#0a0a0a] border border-white/20 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0a0a0a] border-b border-white/10 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-[family-name:var(--font-inter)] font-semibold text-white">
                Application Details
              </h2>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-white/60 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-[family-name:var(--font-inter)] font-semibold text-white mb-4">
                  {selectedApp.name}
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm font-[family-name:var(--font-inter)]">
                  <div>
                    <span className="text-white/60">Position:</span>
                    <p className="text-white">{selectedApp.position}</p>
                  </div>
                  <div>
                    <span className="text-white/60">Email:</span>
                    <p className="text-white">{selectedApp.email}</p>
                  </div>
                  <div>
                    <span className="text-white/60">Phone:</span>
                    <p className="text-white">{selectedApp.phone}</p>
                  </div>
                  <div>
                    <span className="text-white/60">Applied:</span>
                    <p className="text-white">{new Date(selectedApp.created_at).toLocaleString()}</p>
                  </div>
                  {selectedApp.portfolio_url && (
                    <div className="col-span-2">
                      <span className="text-white/60">Portfolio:</span>
                      <p>
                        <a
                          href={selectedApp.portfolio_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:text-white/70 underline"
                        >
                          {selectedApp.portfolio_url}
                        </a>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-[family-name:var(--font-inter)] font-semibold text-white mb-2">
                  Cover Letter
                </h4>
                <p className="text-white/80 font-[family-name:var(--font-inter)] text-sm whitespace-pre-wrap bg-white/5 p-4 border border-white/10">
                  {selectedApp.cover_letter}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-[family-name:var(--font-inter)] font-semibold text-white mb-2">
                  Update Status
                </h4>
                <div className="flex flex-wrap gap-2">
                  {["new", "reviewing", "shortlisted", "interviewed", "hired", "rejected"].map((status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(selectedApp.id, status)}
                      className={`px-4 py-2 text-xs font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest border transition-colors ${
                        selectedApp.status === status
                          ? STATUS_COLORS[status as keyof typeof STATUS_COLORS]
                          : "bg-white/5 text-white/60 border-white/20 hover:border-white/40"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={selectedApp.resume_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white text-black px-6 py-3 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-[#ddd] transition-colors text-center"
                >
                  📄 Download Resume
                </a>
                <a
                  href={`mailto:${selectedApp.email}`}
                  className="flex-1 bg-white/10 text-white px-6 py-3 text-sm font-[family-name:var(--font-inter)] font-medium uppercase tracking-widest hover:bg-white/20 transition-colors text-center border border-white/20"
                >
                  ✉️ Send Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
