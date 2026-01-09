"use client";
import { useState, useEffect } from "react";
import { z } from "zod";
import { toast } from "react-toastify";
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const categorySchema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().optional(),
});

export default function CategoryDialog({ open, setOpen, editData }) {
  const [form, setForm] = useState({ name: "", description: "" });
  const [errors, setErrors] = useState({});
  const queryClient = useQueryClient();

  useEffect(() => {
    if (editData) setForm(editData);
    else setForm({ name: "", description: "" });
  }, [editData]);

  const mutation = useMutation({
    mutationFn: (data) =>
      editData
        ? api.put(`/categories/${editData._id}`, data)
        : api.post("/categories", data),
    onSuccess: () => {
      toast.success(editData ? "Category updated" : "Category created");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      setOpen(false);
    },
    onError: (err) =>
      toast.error(err.response?.data?.message || "Operation failed"),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsed = categorySchema.safeParse(form);

    if (!parsed.success) {
      const errs = {};
      parsed.error.issues.forEach((i) => (errs[i.path[0]] = i.message));
      setErrors(errs);
      return;
    }

    mutation.mutate(form);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editData ? "Edit Category" : "Add Category"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Category name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          {errors.name && <p className="text-red-500">{errors.name}</p>}

          <Input
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <Button type="submit" className="w-full" disabled={mutation.isLoading}>
            {mutation.isLoading
              ? "Saving..."
              : editData
              ? "Save changes"
              : "Create category"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
