"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";

export default function SearchBar({ defaultValue = "", onSearch, debounceTime = 300 }) {
  const [query, setQuery] = useState(defaultValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      onSearch(query);
    }, debounceTime);

    return () => clearTimeout(handler);
  }, [query, onSearch, debounceTime]);

  return (
    <Input
      type="text"
      placeholder="Search..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="border rounded px-2 py-1"
    />
  );
}
