// import { createContext, useContext, useReducer } from "react"
// import { boardReducer } from "./state/boardReducer.js"
// import { initialState } from "./state/initialState"


// const StateContext = createContext()
// const DispatchContext = createContext()

// export function BoardProvider({ children }) {

//     const [state, dispatch] = useReducer(boardReducer, initialState,)
//     return (
//         <DispatchContext.Provider value={dispatch}>
//             <StateContext.Provider value={state}>{children}</StateContext.Provider>
//         </DispatchContext.Provider>
//     )
// }

// export const useBoardState = () => useContext(StateContext);
// export const useBoardDispatch = () => useContext(DispatchContext);

import { createContext, useContext, useReducer } from 'react'
import {BoardReducer} from './state/boardReducer'
import {initialState} from './state/initialState'


const StateContext = useContext()
const DispatchContext = useContext()


export function BoardProvider({ children }) {

    const [state, dispatch] = useReducer(BoardReducer, initialState)

    return (
        <DispatchContext.Provider value={dispatch}>
            <StateContext.Provider value={state}>
            </StateContext.Provider>
        </DispatchContext.Provider>
    )
}

export const useBoardState = () => useContext(StateContext)
export const useBoardDispatch = () => useContext(DispatchContext)