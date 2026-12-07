// Library imports
import { Link } from "react-router";

// Local imports
import type { Post } from "@/types/type";

// types
interface PostProps {
  posts: Post[];
}
const imgUrl = import.meta.env.VITE_IMG_URL;
const BlogPostList = ({ posts }: PostProps) => {
  return (
    <div className="my-8 grid grid-cols-1 gap-8 px-4 md:grid-cols-2 md:px-0 lg:grid-cols-3">
      {posts.map((post) => (
        <Link to={`/posts/${post.id}`} key={post.id}>
          <img
            src={imgUrl + post.image}
            alt="Blog-post"
            className="mb-4 w-full rounded-xl"
            loading="lazy"
            decoding="async"
          />
          <h2 className="line-clamp-1 text-xl font-extrabold">{post.title}</h2>
          <h3 className="line-clamp-3 text-base font-normal">{post.content}</h3>
          <div className="text-sm">
            <span>
              By <span className="font-semibold">{post.author.fullName}</span>{" "}
              on <span className="font-semibold">{post.updatedAt}</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default BlogPostList;
