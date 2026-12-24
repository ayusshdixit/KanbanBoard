// Column.jsx: defines Column, and passes column.id down

import Card from './Card'
import AddCardForm from './AddCardForm';


export default function Column({ column, cards }) {
  return (
    <div className="w-72 shrink-0 rounded-xl bg-neutral-100 p-3">
      <h2 className="mb-3 font-semibold">{column.title}</h2>

      <div className="flex flex-col gap-2">
        {cards.map((card) => (
          <Card key={card.id} card={card} columnId={column.id} />
        ))}
      </div>

      <AddCardForm columnId={column.id} />
    </div>
  );
}



