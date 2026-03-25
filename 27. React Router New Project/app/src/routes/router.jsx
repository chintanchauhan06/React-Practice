import {createBrowserRouter} from 'react-router-dom'
import MainLayout from "../layout/MainLayout"
import Home from "../pages/Home"
import About from "../pages/About"
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import ErrorPage from "../pages/ErrorPage";
import ProtectedRoute from "../utils/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout/>,
    errorElement:<ErrorPage/>,
    children :[
      {
        index:true,
        element:<Home/>,
      },
      {
        path:"about",
        element:<About/>,
        loader : async ()=>{
          const res = await fetch("https://jsonplaceholder.typicode.com/users")
          return res.json()
        }
      },
      {
        path:"dashboard",
        element:(<ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
        ),
      },
      {
        path:"login",
        element: <Login/>
      }
    ]
  }
])