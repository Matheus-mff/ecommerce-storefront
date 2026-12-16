"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function CatalogSearch() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "all";
  const searchParamsString = searchParams.toString();

  const [searchValue, setSearchValue] = useState(search);
  const [previousCategory, setPreviousCategory] = useState(category);
  const [previousSearch, setPreviousSearch] = useState(search);

  if (category !== previousCategory || search !== previousSearch) {
    setPreviousCategory(category);
    setPreviousSearch(search);

    if (category !== previousCategory || searchValue.trim() !== search) {
      setSearchValue(search);
    }
  }

  useEffect(() => {
    const normalizedSearch = searchValue.trim();

    if (normalizedSearch === search) {
      return;
    }

    const timeout = setTimeout(() => {
      const params = new URLSearchParams(searchParamsString);

      params.delete("page");

      if (normalizedSearch) {
        params.set("search", normalizedSearch);
      } else {
        params.delete("search");
      }

      const queryString = params.toString();

      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    }, 350);

    return () => {
      clearTimeout(timeout);
    };
  }, [pathname, router, search, searchParamsString, searchValue]);

  return (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-400"
      />

      <input
        type="search"
        value={searchValue}
        onChange={(event) => setSearchValue(event.target.value)}
        placeholder="Search products"
        aria-label="Search products"
        className="w-full rounded-md border border-zinc-300 bg-white py-2 pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-950"
      />
    </div>
  );
}
