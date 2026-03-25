import Card from "./components/Card";
import Button from "./components/Button";

function App() {
  const users = [
    { id: 1, name: "Chintan", age: 24 },
    { id: 2, name: "Alex", age: 28 },
  ];

  function handleClick() {
    console.log("Button clicked");
  }

  return (
    <div className="flex gap-10 p-10">
      {users.map((user) => (
        <Card key={user.id} name={user.name} age={user.age}>
          <Button func={handleClick}>View {user.name}</Button>
        </Card>
      ))}

      <Card name='aditya' age={23} action={<Button>abcd</Button>} />
    </div>
  );
}

export default App;
