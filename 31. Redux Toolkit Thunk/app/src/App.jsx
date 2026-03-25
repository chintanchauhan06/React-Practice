import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { fetchUser } from "./store/features/user/userSlice"
import Users from "./store/components/Users"

function App() {
  
  const dispatch = useDispatch()

  useEffect(()=>{
     dispatch(fetchUser())
  },[])

  return (
    <>
    <Users/>
      
    </>
  )
}

export default App
