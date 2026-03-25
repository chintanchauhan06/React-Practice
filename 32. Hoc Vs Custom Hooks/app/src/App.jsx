import { useCardLook } from "./customHook/useCardLook"
import { useCounter } from "./customHook/useCounter"
import Alpha from './components/Alpha'

function App(){

  const {count,increment,decrement} = useCounter(0)

  const CardWithAlpha = useCardLook(Alpha)


  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increment}>increment</button>
      <button onClick={decrement}>decrement</button>
      <CardWithAlpha user='mkl'/>
    </div>
  )
}

export default App
