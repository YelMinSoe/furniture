//Library imports
// import { Outlet } from "react-router"

// Local imports
// import { posts } from "@/data/posts";
import BlogPostList from "@/components/blogs/BlogPostList";
import { useInfiniteQuery } from "@tanstack/react-query";
import { postInfiniteQuery } from "@/api/query";
import { Button } from "@/components/ui/button";

const Blog = () => {
  const {
    status,
    data,
    error,
    isFetching,
    isFetchingNextPage,
    // isFetchPreviousPage,
    fetchNextPage,
    // fetchPreviousPage,
    hasNextPage,
    // hasPreviousPage,
  } = useInfiniteQuery(postInfiniteQuery());

  const allPosts = data?.pages.flatMap((page) => page.posts) ?? [];
  return status === "pending" ? (
    <p>Loading</p>
  ) : status === "error" ? (
    <p>Error : {error.message}</p>
  ) : (
    <div className="container mx-auto">
      <div className="text-center text-2xl font-bold md:text-left">
        Latest Blog Posts
      </div>
      <BlogPostList posts={allPosts} />
      <div className="my-4 flex justify-center">
        <Button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
          variant={!hasNextPage ? "ghost" : "secondary"}
        >
          {isFetchingNextPage
            ? "Loading more..."
            : hasNextPage
              ? "Load more"
              : "Nothing more to load"}
        </Button>
      </div>
      <div className="">
        {isFetching && !isFetchingNextPage ? "Background updating" : null}
      </div>
      {/* <Outlet /> */}
    </div>
  );
};

export default Blog;
