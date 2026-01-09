"use client";

import React, { useState, Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDown, Edit, Trash2 } from "lucide-react";
import { useUsers } from "@/hooks/useUsers";

export default function UsersTable() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ name: "", email: "" });

  const { data, isLoading, isError } = useUsers({
    page,
    limit: 10,
    q: search,
    name: filters.name,
    email: filters.email,
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1); // reset page on filter change
  };

  const totalPages = Math.ceil((data?.total || 0) / (data?.limit || 10));

  const editHandler = (user) => console.log("Edit", user);
  const deleteHandler = (user) => console.log("Delete", user);

  return (
    <div className="w-full">
      {/* Top controls */}
      <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
        {/* Left: Global search */}
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[150px] p-2 border rounded"
        />

        {/* Right: Filters dropdown */}
        <Menu as="div" className="relative inline-block text-left shrink-0">
          <Menu.Button className="inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-zinc-900 dark:text-gray-200 dark:border-zinc-700 dark:hover:bg-zinc-800">
            Filters
            <ChevronDown className="ml-2 -mr-1 h-5 w-5" />
          </Menu.Button>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none p-4 space-y-2 z-50">
              <div>
                <label className="block text-sm font-medium">Name</label>
                <input
                  type="text"
                  value={filters.name}
                  onChange={(e) => handleFilterChange("name", e.target.value)}
                  className="mt-1 block w-full p-2 border rounded"
                  placeholder="Filter by name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="text"
                  value={filters.email}
                  onChange={(e) => handleFilterChange("email", e.target.value)}
                  className="mt-1 block w-full p-2 border rounded"
                  placeholder="Filter by email"
                />
              </div>
            </Menu.Items>
          </Transition>
        </Menu>
      </div>

      {/* Table container for horizontal scroll */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-200 dark:border-zinc-700">
          <thead>
            <tr>
              <th className="border px-4 py-2 text-left">Name</th>
              <th className="hidden sm:table-cell border px-4 py-2 text-left">
                Email
              </th>
              <th className="hidden md:table-cell border px-4 py-2 text-left">
                Role
              </th>
              <th className="border px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={4} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan={4} className="p-4 text-center">
                  Error fetching users
                </td>
              </tr>
            ) : data?.data?.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center">
                  No users found
                </td>
              </tr>
            ) : (
              data.data.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-100 dark:hover:bg-zinc-800"
                >
                  <td className="border px-4 py-2">{user.name}</td>
                  <td className="hidden sm:table-cell border px-4 py-2">
                    {user.email}
                  </td>
                  <td className="hidden md:table-cell border px-4 py-2">
                    {user.role}
                  </td>
                  <td className="border px-4 py-2 flex gap-2 justify-center">
                    <button
                      onClick={() => editHandler(user)}
                      className="p-1 border rounded hover:bg-gray-200 dark:hover:bg-zinc-700"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteHandler(user)}
                      className="p-1 border rounded hover:bg-gray-200 dark:hover:bg-zinc-700 text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap justify-between items-center mt-2 gap-2">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="flex-1 text-center">
          Page {page} of {totalPages || 1}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
