
import { createContext, useContext, useReducer } from "react";
import { boardReducer } from "../state/boardReducer";
import { initialState } from "../state/initialState";

const StateContext = createContext(null);
const DispatchContext = createContext(null);

export function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(boardReducer, initialState);

  return (
    <DispatchContext.Provider value={dispatch}>
      <StateContext.Provider value={state}>
        {children}
      </StateContext.Provider>
    </DispatchContext.Provider>
  );
}

export const useBoardState = () => useContext(StateContext);
export const useBoardDispatch = () => useContext(DispatchContext);

