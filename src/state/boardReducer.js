// /*
// Reducer have Function two arguments State and Action 
// State -> The current State  
// Action -> it only describe what should happen , It Futher cantains two Objets = 
// //// 
// {
//  types -> identifies what operation should happen 
//  payload-> Contains additional data needed to perform that operation
// }
// ////



// Every reducers returns a State .

// */

// export function boardReducer(state, action) {
//   switch (action.type) {
//     case "ADD_CARD": {
//       const { columnId, card } = action.payload;
//       const column = state.columns[columnId];

//       return {
//         ...state,
//         cards: { ...state.cards, [card.id]: card },
//         columns: {
//           ...state.columns,
//           [columnId]: { ...column, cardIds: [...column.cardIds, card.id] },
//         },
//       };
//     }

//     case "DELETE_CARD": {

//       const { columnId, cardId } = action.payload

//       const column = state.columns[columnId]

//       const cards = { ...state.cards };
//       delete cards[cardId];

//       return {
//         ...state,
//         cards,
//         columns: {
//           ...state.calumns,
//           [columnId]: { ...column, cardIds: cardId.filter((id) => id !== cardId) }
//         }
//       }
//     }
//     default:
//       return state;
//   }
// }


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
          [cardId]: {...card , title : title}
        }

      }
    }
    default:
      return state
  }
}