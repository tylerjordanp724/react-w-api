import { useEffect, useState } from 'react';
import Card from './components/Card';
import './App.scss';

function App() {

  const [coffee, setCoffee] = useState("");
  useEffect(() => {
    fetch('https://coffee.alexflipnote.dev/random', {
        method: "GET",
        mode: "no-cors"
    })
    .then((res) => {
        console.log(res);
        return res.json();
    })
    .catch(error => 
        // error message here
        console.log(error)
    )
    .then((data) => {
        console.log(data);
        setCoffee(data);
        return data;

    })
}, []);
  return (
    <div className="app">
      <div className="container">
        <Card 
          title="Card title" 
          body="Ater ignis fusce fume, te evoco ut potentium tuas monstras. Cupidibus flamis hic veni. Caelo sub isto hanc arborem consumo. Lucem tenebrasque, tuam monstra. Impetuum tuum evoco ad devorandum, anc omnes hospitas devora." />
      </div>
    </div>
  );
}

export default App;
