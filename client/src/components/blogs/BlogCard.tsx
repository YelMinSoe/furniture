// Library imports

// Local imports
import type { Post } from "@/types/type";
import { Link } from "react-router";

// types
interface PostProps {
  posts: Post[];
}
// const imageUrl = import.meta.env.VITE_IMG_URL;

const BlogCard = ({ posts }: PostProps) => {
  return (
    <div className="my-8 grid grid-cols-1 gap-8 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-3">
      {posts.map((post) => (
        <Link to={`/posts/${post.id}`} key={post.id}>
          <img
            src={post.image}
            alt="Blog-post"
            className="mb-4 w-full rounded-2xl"
            loading="lazy"
            decoding="async"
          />
          <h3 className="ml-4 line-clamp-1 font-semibold">{post.title}</h3>
          <div className="mt-2 ml-4 text-sm">
            <span>
              By <span className="font-semibold">{post.author.fullName}</span>{" "}
              on <span className="ml-1 font-semibold">{post.updatedAt}</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default BlogCard;
