import './App.css'
import Card from './components/Card'

function App() {

    const cards = [
    {id:1,title:"React",desc:"React is a JS library"},
    {id:2,title:"Vue",desc:"Vue is a JS framework"},
    {id:3,title:"Angular",desc:"Angular is a TS framework"}
  ]


  return (
    <div style={{display:'flex',gap:'20px'}}>

      {
        cards.map((card)=>{
          return(
            <Card
            key = {card.id}
            title = {card.title}
            desc = {card.desc}
             />
          )
        })
      }

    </div>
  )
}

export default App
