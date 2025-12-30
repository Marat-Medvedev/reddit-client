import { useState } from "react";
import AddLaneModal from "../../subreddit-picker/components/AddLaneModal";

function SubredditPicker({ onButtonClick }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div>
        <button
          onClick={() => {
            setIsOpen(true);
          }}
          disabled={isOpen}
        >
          Add Lane
        </button>
      </div>
      {isOpen && <AddLaneModal onButtonClick={onButtonClick} />}
    </>
  );
}

export default SubredditPicker;
