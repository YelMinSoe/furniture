import { QueryClient, keepPreviousData } from "@tanstack/react-query";

// Local imports
import api from "."; //in the same folder

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 mins  (cache time or out of date after 5 mins)(default is  0 min)
      // retry : 2   // default is 3
    },
  },
});

// call api
const fetchProducts = async (q?: string) => {
  const response = await api.get(`users/products${q ?? ""}`);
  return response.data;
};
export const productQuery = (q?: string) => ({
  queryKey: ["products", q],
  queryFn: () => fetchProducts(q),
});

const fetchPosts = async (q?: string) =>
  api.get(`users/posts${q ?? ""}`).then((response) => response.data);

export const postQuery = (q?: string) => ({
  queryKey: ["posts", q],
  queryFn: () => fetchPosts(q),
});
