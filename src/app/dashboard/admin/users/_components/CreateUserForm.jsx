"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function CreateUserForm({ currentUser }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("waiter");
  const [permissions, setPermissions] = useState([]);
  const [locations, setLocations] = useState([]);
  const [allLocations, setAllLocations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch all locations (admin only)
    if (currentUser.role === "admin") {
      api.get("/api/locations").then(res => setAllLocations(res.data));
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { name, email, password };

      if (currentUser.role === "admin") {
        payload.role = role;
        payload.permissions = permissions;
        payload.locations = locations;
      }

      const res = await axios.post("/api/users", payload);
      console.log(res.data);
      router.push("/dashboard/admin/users"); // redirect after create
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.message || "Error creating user");
    } finally {
      setLoading(false);
    }
  };

  const togglePermission = (perm) => {
    if (permissions.includes(perm)) {
      setPermissions(permissions.filter(p => p !== perm));
    } else {
      setPermissions([...permissions, perm]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg p-4 border rounded space-y-4 bg-white dark:bg-zinc-900">
      <div>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-2 border rounded"/>
      </div>

      <div>
        <label>Email</label>
        <input value={email} type="email" onChange={(e) => setEmail(e.target.value)} required className="w-full p-2 border rounded"/>
      </div>

      <div>
        <label>Password</label>
        <input value={password} type="password" onChange={(e) => setPassword(e.target.value)} required className="w-full p-2 border rounded"/>
      </div>

      {currentUser.role === "admin" && (
        <>
          <div>
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-2 border rounded">
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="waiter">Waiter</option>
              <option value="chef">Chef</option>
            </select>
          </div>

          <div>
            <label>Permissions</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {["product:view","product:edit","order:view","order:edit"].map(p => (
                <label key={p} className="flex items-center gap-1">
                  <input type="checkbox" checked={permissions.includes(p)} onChange={() => togglePermission(p)} />
                  {p}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label>Locations</label>
            <select multiple value={locations} onChange={(e) => setLocations(Array.from(e.target.selectedOptions, o => o.value))} className="w-full p-2 border rounded">
              {allLocations.map(loc => (
                <option key={loc._id} value={loc._id}>{loc.name}</option>
              ))}
            </select>
          </div>
        </>
      )}

      <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        {loading ? "Creating..." : "Create User"}
      </button>
    </form>
  );
}
