import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Layout from './components/Layout'
import Footer from './components/Footer'

function App() {

  const [user,setUser] = useState('chintan')

  function updateUser(data){
    setUser(data)
  }

  return (
    <>

    <Header user={user} updateUser={updateUser} />
    <Layout user={user}/>
    <Footer user={user}/>

    </>
  )
}

export default App
