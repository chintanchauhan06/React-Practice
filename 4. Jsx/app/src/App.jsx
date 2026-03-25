import './App.css'
import Header from './Header'

function App() {

  const user = {
    name : 'chintan',
    age : 22
  }

  const skills = ['html','css','react']
  
  return (
    <>

    <Header title={<h1>hello {user.name}</h1>} />

    {
      user.age >= 18 ?
      <p>you are an adult</p>
      :
      <p>you are minor</p>
    }

    <h2>skills</h2>

    {
      skills.map((item,index)=>{
        return(
          <p key={index}>{item}</p>
        )
      })
    }
      
    </>
  )
}

export default App
