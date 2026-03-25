import {useSelector,useDispatch} from 'react-redux'
import { addToProduct } from './redux/reducer/productReducer'

function App() {
  
  const state = useSelector(state=>state.products)

  const dispatch = useDispatch()

  return (
    <>
      <h1>hello</h1>
      <button onClick={()=>dispatch(addToProduct())}>click</button>

      
    </>
  )
}

export default App
