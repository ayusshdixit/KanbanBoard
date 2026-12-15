import Board from "./components/Board"
import { initialState } from "./state/initialState"

 export default function App() {
  return (
     <div className="min-h-screen bg-neutral-800 text-neutral-900">
          <Board state={initialState}/>
    </div>
  )
}

 
