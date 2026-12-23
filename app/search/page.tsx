import { Metadata } from "next";
import MediaCard from "../ui/media-card";
import Search from "../ui/search";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Search",
};

//map results and pass object to itemcard

//maybe move search component to this page

//move trending and discover to seperate page? or overwrite when search is active
export default async function Page() {
  return (
    <>
      <div className="flex flex-row justify-between">
        <h1 className="mt-2 mb-4 lg:mt-0">Search</h1>
        <Suspense>
          <Search />
        </Suspense>
      </div>
      <div className="flex flex-row flex-wrap justify-between lg:justify-normal">
        {/* 
        <MediaCard />
        <MediaCard />
        <MediaCard />
        */}
      </div>
    </>
  );
}
