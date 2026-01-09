// components/locations/LocationCrudSimple.jsx
"use client";

import React, { useState, useEffect } from "react";
import {
  useLocations,
  useCreateLocation,
  useUpdateLocation,
  useDeleteLocation,
} from "@/hooks/useLocations";

export default function LocationCrudSimple({
  initialData,
  defaultPage = 1,
  defaultLimit = 10,
  defaultQ = "",
}) {
  const [page, setPage] = useState(defaultPage);
  const [limit] = useState(defaultLimit);
  const [q, setQ] = useState(defaultQ);

  const query = useLocations({ page, limit, q });
  const data = query.data ?? initialData;

  const createLoc = useCreateLocation();
  const updateLoc = useUpdateLocation();
  const deleteLoc = useDeleteLocation();

  // Add form state
  const [newName, setNewName] = useState("");
  const [newAddress, setNewAddress] = useState("");

  // Inline edit state
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAddress, setEditAddress] = useState("");

  const startEdit = (loc) => {
    setEditId(loc._id);
    setEditName(loc.name);
    setEditAddress(loc.address || "");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditAddress("");
  };

  const saveEdit = async () => {
    await updateLoc.mutateAsync({
      id: editId,
      data: { name: editName, address: editAddress },
    });
    cancelEdit();
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;

    await createLoc.mutateAsync({
      name: newName,
      address: newAddress,
    });

    setNewName("");
    setNewAddress("");
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this location?")) return;
    await deleteLoc.mutateAsync(id);
  };

  const total = data?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="flex gap-2 max-w-md">
        <input
          type="text"
          placeholder="Search location..."
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(1);
          }}
          className="flex-1 p-2 border rounded"
        />
      </div>

      {/* Add form */}
      <form onSubmit={handleAdd} className="space-y-2 max-w-md">
        <h2 className="text-lg font-semibold">Add New Location</h2>

        <input
          type="text"
          placeholder="Location name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          placeholder="Address (optional)"
          value={newAddress}
          onChange={(e) => setNewAddress(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add Location
        </button>
      </form>

      {/* List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Locations List</h2>

        {data?.data?.length === 0 && (
          <p className="text-gray-500">No locations found.</p>
        )}

        {data?.data?.map((loc) => (
          <div
            key={loc._id}
            className="p-4 border rounded flex flex-col gap-2 bg-gray-50 dark:bg-zinc-900"
          >
            {editId === loc._id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="p-2 border rounded"
                />
                <input
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="p-2 border rounded"
                />

                <div className="flex gap-2">
                  <button
                    onClick={saveEdit}
                    className="px-3 py-1 bg-green-600 text-white rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-3 py-1 border rounded"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="font-semibold">{loc.name}</div>
                <div className="text-gray-600">{loc.address || "-"}</div>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => startEdit(loc)}
                    className="px-3 py-1 border rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(loc._id)}
                    className="px-3 py-1 border rounded text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-between max-w-md">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          Prev
        </button>

        <div>Page {page} of {totalPages}</div>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
