
import Column from "./Column";
import { useBoardState } from "../context/BoardContext";

export default function Board() {
  const state = useBoardState();

  return (
    <div className="flex gap-4 overflow-x-auto m-4 p-6">
      {state.columnOrder.map((columnId) => {
        const column = state.columns[columnId];

        const cards = column.cardIds.map(
          (cardId) => state.cards[cardId]
        );

        return (
          <Column
            key={column.id}
            column={column}
            cards={cards}
          />
        );
      })}
    </div>
  );
}





