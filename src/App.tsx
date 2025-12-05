import "./App.css";
import { getRedditPosts } from "./api/reddit";
import { useState } from "react";

function App() {
  const [after, setAfter] = useState(null);
  const [posts, setPosts] = useState({});

  const handleGetRedditPosts = async () => {
    const posts = await getRedditPosts("comics", 3);
    setPosts(posts);
    setAfter(posts.after);
    console.log("posts inside handleGetRedditPosts", posts);
  };

  const handleLoadMorePosts = async () => {
    const posts = await getRedditPosts("comics", 3, after);
    setPosts((prev) => {
      return {
        ...prev,
        children: [...prev.children, ...posts.children],
      };
    });
    setAfter(posts.after);
    console.log("posts inside handleLoadMorePosts", posts);
  };

  console.log("posts inside App", posts);
  console.log("after inside App", after);

  return (
    <>
      <button
        onClick={() => {
          handleGetRedditPosts();
        }}
      >
        Get Reddit Posts
      </button>
      {posts.children && (
        <ul>
          {posts.children.map((post) => (
            <li key={post.data.name}>{post.data.title}</li>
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

export default App;
