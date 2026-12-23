import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Discover",
};

export default function page() {
  return (
    <div>
      <h2>Discover</h2>
      <Link href={"/trending"}>
        <h2>Trending</h2>
        <ChevronRightIcon className="bg-element/90 ml-2 size-9 rounded-full p-1" />
      </Link>
    </div>
  );
}
