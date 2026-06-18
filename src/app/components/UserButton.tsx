"use client";

import React, { useEffect, useState } from "react";
import UserForm from "./UserForm";

type User = {
  _id?: string;
  name: string;
  email: string;
};

export default function UserButton() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Fetch users from the test API route which returns { success, users, products }
  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/test/users");
      if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`);
      const data = await res.json();

      // data may be { success: true, users: [...], products: [...] }
      const list: User[] = data.users || data || [];
      setUsers(list);
    } catch (err) {
      console.error("fetchUsers error:", err);
      setUsers([]);
    }
  };

  const deleteUser = async (id?: string) => {
    if (!id) return;
    try {
      const res = await fetch("/api/test/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
      await fetchUsers();
    } catch (err) {
      console.error("deleteUser error:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-10 space-y-6">
      <h1 className="text-3xl font-bold">CRUD App</h1>

      <UserForm
        fetchUsers={fetchUsers}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
      />

      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user._id || user.email}
            className="p-4 border rounded-lg flex justify-between"
          >
            <div>
              <p className="font-semibold">{user.name}</p>
              <p>{user.email}</p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setSelectedUser(user)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteUser(user._id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
