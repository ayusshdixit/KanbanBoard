export function boardReducer(state, action) {
  switch (action.type) {
    case 'ADD_CARD': {
      const { columnId, card } = action.payload
      const column = state.columns[columnId]

      return {
        ...state,
        cards: { ...state.cards, [card.id]: card },
        columns: {
          ...state.columns,
          [columnId]: { ...column, cardIds: [...column.cardIds, card.id] }
        }
      }
    }

    case "DELETE_CARD": {
      const { columnId, cardId } = action.payload

      const column = state.columns[columnId]
      const cards = { ...state.cards }
      delete cards[cardId]

      return {
        ...state,
        cards,
        columns: {
          ...state.columns,
          [columnId]: { ...column, cardIds: column.cardIds.filter((id) => id !== cardId) }
        }
      }
    }
    case "EDIT_CARD": {
      const { cardId, title } = action.payload
      const card = state.cards[cardId]
      return {
        ...state,
        cards: {
          ...state.cards,
          [cardId]: { ...card, title }
        }

      }
    }
    case "MOVE_CARD": {
      const { cardId, fromColumnId, toColumnId, toIndex } = action.payload;

      const from = state.columns[fromColumnId]; // the column the card is picked from
      const to = state.columns[toColumnId];     // the column the card is placed in

      // every id in the source column except the card being moved
      const newFromIds = from.cardIds.filter((id) => id !== cardId);

      // the ids before the spot, then the card, then the ids from the spot on
      const newToIds = [
        ...to.cardIds.slice(0, toIndex),
        cardId,
        ...to.cardIds.slice(toIndex),
      ];

      return {
        ...state,
        columns: {
          ...state.columns,
          [fromColumnId]: { ...from, cardIds: newFromIds }, // source column with its new ids
          [toColumnId]: { ...to, cardIds: newToIds },       // destination column with its new ids
        },
      };
    }
    default:
      return state
  }
}

