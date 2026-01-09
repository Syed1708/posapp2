"use client";
import { toast } from "react-toastify";
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";

export default function CategoryTable({ categories }) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/categories/${id}`),
    onSuccess: () => {
      toast.success("Category deactivated");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to delete");
    },
  });

  return (
    <table className="w-full border-collapse border border-gray-200">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 text-left border">Name</th>
          <th className="p-2 text-left border">Description</th>
          <th className="p-2 text-left border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {categories.map((cat) => (
          <tr key={cat._id}>
            <td className="p-2 border">{cat.name}</td>
            <td className="p-2 border">{cat.description || "-"}</td>
            <td className="p-2 border flex gap-2">
              <Button size="sm" onClick={() => console.log("Edit", cat)}>Edit</Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => {
                  if (confirm("Are you sure?")) deleteMutation.mutate(cat._id);
                }}
              >
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
