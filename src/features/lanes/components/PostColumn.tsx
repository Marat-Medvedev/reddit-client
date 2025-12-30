import { getRedditPosts } from "../../../api/reddit";
import { useState } from "react";
import PostItem from "../../lanes/components/PostItem";

function PostColumn({ name }) {
  const [after, setAfter] = useState<string | undefined>(undefined);
  const [posts, setPosts] = useState({});

  const handleGetRedditPosts = async () => {
    const posts = await getRedditPosts(name, 3);
    setPosts(posts);
    setAfter(posts.after);
  };

  const handleLoadMorePosts = async () => {
    const posts = await getRedditPosts(name, 3, after);
    setPosts((prev) => {
      return {
        ...prev,
        children: [...prev.children, ...posts.children],
      };
    });
    setAfter(posts.after);
  };

  return (
    <>
      <button
        onClick={() => {
          handleGetRedditPosts();
        }}
      >
        Get Reddit Posts
      </button>
      {posts?.children && (
        <ul>
          {posts.children.map((post) => (
            <PostItem item={post} />
          ))}
        </ul>
      )}
      <div id="controls">
        <button
          onClick={() => {
            handleLoadMorePosts();
          }}
        >
          Load more
        </button>
      </div>
    </>
  );
}

export default PostColumn;
