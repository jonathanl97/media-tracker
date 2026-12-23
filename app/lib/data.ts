import { SearchAPI, MultiSearchResultItem } from "@lorenzopant/tmdb";

//fix env types

interface SearchParams {
  search?: string;
  page?: number;
}

export async function fetchSearchResults(searchParams: SearchParams) {
  const searchApi = new SearchAPI(process.env.TMDB_API_KEY ?? "");
  const results = searchApi.multi({
    query: searchParams.search || "",
  });

  console.log(results);

  return results;
}
