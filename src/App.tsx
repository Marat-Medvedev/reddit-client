import { useState } from "react";
import "./App.css";
import SubredditPicker from "./features/subreddit-picker/components/SubredditPicker";
import PostList from "./features/lanes/components/PostList";

function App() {
  const [activeSubs, setActiveSubs] = useState([]);

  const handleAddSubreddit = (subredditName: string) => {
    setActiveSubs((prev) => [...prev, subredditName]);
  };

  console.log(activeSubs);

  return (
    <div>
      <PostList subs={activeSubs} />
      <SubredditPicker onButtonClick={handleAddSubreddit} />
    </div>
  );
}

export default App;
