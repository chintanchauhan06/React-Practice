import "./App.css";
import Card from "./components/Card";

function App() {
  const cards = [
    { id: 1, title: "1st card", disc: "first discription" },
    { id: 2, title: "2st card", disc: "second discription" },
    { id: 3, title: "3st card", disc: "third discription" },
    { id: 4, title: "4st card", disc: "fourth discription" },
    { id: 5, title: "5st card", disc: "fifth discription" },
  ];

  return (
    <>
      {cards.map((card) => (

        <Card key={card.id} title={card.title} disc={card.disc} />
      )
      )}
    </>
  );  
}

export default App;
