"use client"; // Only if you need client interactivity, but data fetching can be server component

import { useState } from "react";
import CategoryTable from "./CategoryTable";
import CategoryDialog from "./CategoryDialog";
import { useCategories } from "@/hooks/useCategories";
import SearchBar from "../../_components/SearchBar";
import Pagination from "../../_components/Pagination";

export default function CategoriesPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [editData, setEditData] = useState(null);

  const { data, isLoading, error } = useCategories({ q: search, page });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading categories</div>;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-2xl font-semibold">Categories</h1>
        <div className="flex gap-2">
          <SearchBar defaultValue={search} onSearch={(q) => { setSearch(q); setPage(1); }} />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => { setEditData(null); setOpenDialog(true); }}
          >
            Add Category
          </button>
        </div>
      </div>

      <CategoryTable categories={data?.categories || []} />

      <Pagination
        page={page}
        totalPages={data?.totalPages || 1}
        onPageChange={(p) => setPage(p)}
      />

      <CategoryDialog
        open={openDialog}
        setOpen={setOpenDialog}
        editData={editData}
      />
    </div>
  );
}
