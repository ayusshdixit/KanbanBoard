import Board from "./components/Board"
import { initialState } from "./state/initialState"
import { BoardProvider } from "./context/BoardContext"

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-800 text-neutral-900">
      <BoardProvider>
        <Board />
      </BoardProvider>
    </div>
  )
}


