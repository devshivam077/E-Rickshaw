"use client";
import React, { useEffect, useState } from "react";

type User = {
  _id?: string;
  name: string;
  email: string;
};

interface Props {
  fetchUsers: () => Promise<void> | void;
  selectedUser: User | null;
  setSelectedUser: (u: User | null) => void;
}

export default function UserForm({
  fetchUsers,
  selectedUser,
  setSelectedUser,
}: Props) {
  const [name, setName] = useState<string>(selectedUser?.name || "");
  const [email, setEmail] = useState<string>(selectedUser?.email || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Keep local state in sync when selectedUser changes (for edit)
  useEffect(() => {
    setName(selectedUser?.name || "");
    setEmail(selectedUser?.email || "");
    setError(null);
  }, [selectedUser]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const method = selectedUser ? "PUT" : "POST";

    try {
      if (!name || !email) {
        setError("Name and email are required");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/test/users", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          selectedUser ? { id: selectedUser._id, name, email } : { name, email }
        ),
      });

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      setName("");
      setEmail("");
      setSelectedUser(null);
      await fetchUsers();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save user";
      console.error("Submit Error:", err);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-gray-100 rounded-xl space-y-3">
      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Name"
        className="border p-2 w-full rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />

      <input
        type="email"
        placeholder="Email"
        className="border p-2 w-full rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={loading}
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Saving..." : selectedUser ? "Update" : "Add User"}
      </button>
    </form>
  );
}
