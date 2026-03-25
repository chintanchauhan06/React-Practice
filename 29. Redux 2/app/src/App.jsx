import { useSelector, useDispatch } from "react-redux";
import { addToProduct, increment } from "./redux/action/productAction";
import Products from "./Products";
function App() {
  const state = useSelector((state) => state);
  const count = useSelector(state => state.productReducer.count)
  const dispatch = useDispatch();

  const handleAddToProduct = ()=>{
    dispatch(addToProduct({
      id : 1,
      name:'chintan'
    }))
  }

  const handleIncrement = ()=>{
    dispatch(increment())
  }

  return (
    <>
      {/* <button onClick={()=>dispatch(addToProduct({
         name:'chintan'
      }))}>click</button> */}

      <h1>{count}</h1>

      <button onClick={handleAddToProduct}>click</button>

      <button onClick={handleIncrement}>count</button>

      
      <Products/>
    </>
  );
}
export default App;
