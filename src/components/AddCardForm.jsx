import { useState } from "react";
import { useBoardDispatch } from "../context/BoardContext";

export default function AddCardForm({ columnId }) {
  const [title, setTitle] = useState("");
  //This id for title 
  const [isAdding, setIsAdding] = useState(false);
 // This is for button accessibility 
 // if true make it accessible if false disable it 


  const dispatch = useBoardDispatch();


  // then we have a handle submit button which runs on submit of form 
  function handleSubmit(e) {
    e.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) return;

    const newCard = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
    };

    dispatch({
      type: "ADD_CARD",
      payload: {
        columnId,
        card: newCard,
      },
    });

    setTitle("");
    setIsAdding(false);
  }

  if (!isAdding) {
    return (
      <button
        onClick={() => setIsAdding(true)}
        className="mt-3 w-full rounded-lg p-2 text-left text-neutral-500 hover:bg-neutral-200"
      >
        + Add a card
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter card title..."
        className="w-full rounded-lg border p-3 outline-none"
      />

      <div className="mt-2 flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-3 py-2 text-white"
        >
          Add card
        </button>

        <button
          type="button"
          onClick={() => {
            setTitle("");
            setIsAdding(false);
          }}
          className="rounded-lg bg-neutral-200 px-3 py-2"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

