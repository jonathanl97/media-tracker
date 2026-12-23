"use client";

import { useDebouncedCallback } from "use-debounce";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { parseAsInteger, useQueryState } from "nuqs";

export default function Search() {
  const [search, setSearch] = useQueryState("search", {
    shallow: false,
    defaultValue: "",
    history: "push",
  });
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));

  //replace debounce with nuqs limiturlupdates?
  const handleSearch = useDebouncedCallback((term: string) => {
    setSearch(term);
  }, 2000);

  return (
    <div>
      <div className="flex flex-row justify-between">
        <input
          className="bg-element/90 h-9 w-100 rounded-full px-4"
          placeholder="Search"
          onChange={(e) => {
            handleSearch(e.target.value);
          }}
        />
        <button className="bg-element/90 hover:bg-primary-400 ml-2 size-9 cursor-pointer rounded-full p-1">
          <MagnifyingGlassIcon />
        </button>
      </div>
    </div>
  );
}
