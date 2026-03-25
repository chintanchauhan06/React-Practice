import './App.css'
import UserCard from './UserCard'

function App() {

  const arr = ['aditya','rahul','vikas']

  const arr1 = [
    {name:'chintan',age:22,id:1},
    {name:'tirth',age:23,id:2},
    {name:'prince',age:24,id:3}
  ]

  const arr2 = [
    ['html','css','js'],
    ['node','python','java'],
    [1,2,3]
  ]

  return (
    <>

    {/* {
      arr.map((elem)=>{
        return(
          <div key={elem}>{elem}</div>
        )
      })
    } */}

    {/* {
      arr1.map((elem)=>{
        return(
          <div>
            <p>{elem.name}</p>
            <p>{elem.age}</p>
            <p>{elem.id}</p>
            
          </div>
        )
      })
    } */}

    {/* {
      arr2.map((elem,ind)=>{
        return(
          <div key={ind}>
            {
              elem.map((nest,index)=>{
                return(
                  <h1 key={index}>{nest}</h1>
                )
              })
            }
          </div>
        )
      })
    } */}

    {
      arr1.map((user)=>{
        return(
          <UserCard key={user.id} userDetails={user}/>
        )
      })
    }
      
    </>
  )
}

export default App
