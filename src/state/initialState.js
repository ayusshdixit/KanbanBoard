export const initialState = {
  cards: {
    c1: { id: "c1", title: "Learn useReducer" },
    c2: { id: "c2", title: "Build the board" },
    c3: { id: "c3", title: "Deploy it" },
  },
  columns: {
    todo:  { id: "todo",  title: "To do",       cardIds: ["c1", "c2"] },
    doing: { id: "doing", title: "In progress", cardIds: ["c3"] },
    done:  { id: "done",  title: "Done",        cardIds: [] },
  },
  columnOrder: ["todo", "doing", "done"],
};