import PostColumn from "./PostColumn";

function PostList({ subs }) {
  return subs.map((sub) => {
    return <PostColumn key={sub} name={sub} />;
  });
}

export default PostList;
