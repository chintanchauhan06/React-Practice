import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Contact from './components/Contact'
import About from './components/About'
import Layout from './components/Layout' 

import { createBrowserRouter,RouterProvider } from 'react-router-dom'


function App() {
 
  const router = createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
      path:'/',
      element:<Home/>
    },
    {
      path:'/about/:id',
      element:<About/>
    },
    {
      path:'/contact',
      element:<Contact/>
    }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router}/>
      {/* <Navbar/> */}
    </>
  )
}

export default App
