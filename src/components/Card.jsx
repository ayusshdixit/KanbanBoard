import { useBoardDispatch } from "../context/BoardContext";

export default function Card({ card, columnId }) {
  const dispatch = useBoardDispatch();

  function handleDelete() {
    dispatch({ type: "DELETE_CARD", payload: { columnId, cardId: card.id } });
  }

  return (
    <div className="flex justify-between gap-2 rounded-lg bg-white p-3 shadow">
      <span>{card.title}</span>
      <button
        type="button"
        onClick={handleDelete}
        aria-label={`Delete ${card.title}`}
        className="text-neutral-400 hover:text-red-600"
      >
        ✕
      </button>
    </div>
  );
}