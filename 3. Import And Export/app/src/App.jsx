import Header, { Card, Card2 } from "./Header"
import reactLogo from "./assets/react.svg"
import { sum } from "./utility"
import data from "./data.json"

function App(){

  const result = sum(1,2)

  console.log("Sum Result:", result)
  console.log("JSON Data:", data)

  return(

    <>

      {/* Header component */}
      <Header />

      {/* Card components */}
      <Card />
      <Card2 />

      {/* Image from public folder */}
      <img src="/vite.svg" alt="vite logo" />

      {/* Best practice image import */}
      <img src={reactLogo} alt="react logo"/>

    </>

  )
}

export default App