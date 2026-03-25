import { useDispatch } from "react-redux"
import Counter from "./store/components/Counter"
import { chnageName } from "./store/features/counter/counterSlice"


function App() {

  const dispatch = useDispatch()
  

  return (
    <>
      <Counter/>
      <input type="text" onChange={(e)=>dispatch(chnageName(e.target.value))} />
    </>
  )
}

export default App
