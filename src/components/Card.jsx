import { useState } from "react";
import { useBoardDispatch } from "../context/BoardContext";

export default function Card({ card, columnId }) {
  const dispatch = useBoardDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(card.title);

  function startEditing() {
    setTitle(card.title);
    setIsEditing(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    dispatch({ type: "EDIT_CARD", payload: { cardId: card.id, title: trimmed } });
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <form onSubmit={handleSubmit}>
        <input
          autoFocus
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setIsEditing(false)}
          aria-label="Card title"
          className="w-full rounded-lg border border-neutral-300 bg-white p-3"
        />
      </form>
    );
  }

  return (
    <div className="flex justify-between gap-2 rounded-lg bg-white p-3 shadow">
      <span onDoubleClick={startEditing}>{card.title}</span>
      <button
        type="button"
        onClick={() => dispatch({ type: "DELETE_CARD", payload: { columnId, cardId: card.id } })}
        aria-label={`Delete ${card.title}`}
        className="text-neutral-400 hover:text-red-600"
      >
        ✕
      </button>
      <button
        type="button"
        onClick={() => {
          const columnOrder = ["todo", "progress", "done"]
          const currentIndex = columnOrder.indexOf(columnId)
          const nextColumnId = columnOrder[currentIndex + 1];

          if (currentIndex === columnOrder.length - 1) return;

          dispatch({
            type: "MOVE_CARD",
            payload: { cardId: card.id, fromColumnId: columnId, toColumnId: nextColumnId, toIndex: 0 },
          })

        }
        }
      >
        →
      </button>
      <button
        type="button"
        onClick={() => {
          const columnOrder = ["todo", "progress", "done"]
          const currentIndex = columnOrder.indexOf(columnId)
          const nextColumnId = columnOrder[currentIndex - 1];

          if (currentIndex === 0) return;

          dispatch({
            type: "MOVE_CARD",
            payload: { cardId: card.id, fromColumnId: columnId, toColumnId: nextColumnId, toIndex: 0 },
          })

        }
        }
      >
      ←
      </button>
    </div>
  );
}