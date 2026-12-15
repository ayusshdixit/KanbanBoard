
import Column from './Column'

export default function Board({state}) {
    return (
        <div className='flex m-4 p-6'>
            {state.columnOrder.map((columnId) => {
                const column = state.columns[columnId]
                const cards = column.cardIds.map((cardId) => state.cards[cardId])
                return <Column key={column.id} column={column} cards={cards} />
            })
            }
        </div>
    )
}







