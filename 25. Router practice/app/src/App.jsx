import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"
import UserDetails from "./pages/UserDetails"


function App() {
  

  return (
    <>

    <Navbar/>

    <Routes>

      <Route path="/" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />
      <Route path="/contact/:id" element={<UserDetails/>} />
      

    </Routes>
      
    </>
  )
}

export default App
