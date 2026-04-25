"use client";

import { useEffect, useState } from "react";
import { INDUSTRIES } from "@/lib/types";

interface UserRow {
  id: string;
  name: string;
  email: string;
  company: string;
  industry: string;
  interests: string[];
  createdAt: string;
  // Transaction info (placeholder for future)
  transactions: number;
  totalSpent: string;
  status: "active" | "inactive";
}

export default function AdminUsers() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("/api/users")
      .then((r) => r.json())
      .then((data) => {
        // Map from API response format
        const rawUsers = data.users || [];
        const mapped = rawUsers.map((u: any) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          company: u.company || "-",
          industry: u.industry,
          interests: u.interests || [],
          createdAt: u.created_at || u.createdAt,
          transactions: u.transactions ?? 0,
          totalSpent: u.totalSpent || "$0",
          status: u.status || "active",
        }));
        setUsers(mapped);
      })
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  const getIndustryLabel = (id: string) => {
    const ind = INDUSTRIES.find((i) => i.id === id);
    return ind ? `${ind.icon} ${ind.label}` : id;
  };

  const filtered = users.filter(
    (u) =>
      !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-surface-900">User Management</h1>
        <span className="text-sm text-surface-400 bg-surface-100 px-3 py-1.5 rounded-full">
          {users.length} registered users
        </span>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name, email, or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm px-4 py-2 rounded-xl border border-surface-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none text-sm"
        />
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-surface-400 text-center py-20">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-surface-400 text-center py-20">
          {search ? "No users matching your search" : "No registered users yet"}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-surface-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 border-b border-surface-200">
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Name</th>
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Email</th>
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Company</th>
                <th className="text-left px-4 py-3 font-semibold text-surface-600">Industry</th>
                <th className="text-center px-4 py-3 font-semibold text-surface-600">Transactions</th>
                <th className="text-right px-4 py-3 font-semibold text-surface-600">Total Spent</th>
                <th className="text-right px-4 py-3 font-semibold text-surface-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b border-surface-100 hover:bg-surface-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
                        {u.name[0]}
                      </div>
                      <span className="font-medium text-surface-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-surface-500 text-xs">{u.email}</td>
                  <td className="px-4 py-3 text-surface-500 text-xs">{u.company}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs bg-brand-50 text-brand-700 px-2 py-0.5 rounded-full font-medium">
                      {getIndustryLabel(u.industry)}
                    </span>
                    {u.interests.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {u.interests.slice(0, 2).map((int) => (
                          <span key={int} className="text-[10px] text-surface-400 bg-surface-100 px-1.5 py-0.5 rounded">
                            {int}
                          </span>
                        ))}
                        {u.interests.length > 2 && (
                          <span className="text-[10px] text-surface-400">+{u.interests.length - 2}</span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center text-surface-600">{u.transactions}</td>
                  <td className="px-4 py-3 text-right font-medium text-surface-800">{u.totalSpent}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                      {u.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Info box */}
      <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <span className="text-lg">💡</span>
          <div>
            <p className="text-sm font-semibold text-amber-800 mb-1">Transaction tracking coming soon</p>
            <p className="text-xs text-amber-700">
              Once we integrate Stripe or a payment gateway, user transactions, order history, and spending analytics
              will appear here automatically. For now, transactions count as 0.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
