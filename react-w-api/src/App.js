import { useEffect, useState } from 'react';
import Card from './components/Card';
import './App.scss';

function App() {

  const [fetchData, setFetchData] = useState("");
  useEffect(() => {
    fetch('https://sabrinaclaudio.co/wp-json/wp/v2/media', {
        method: "GET",
    })
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      setFetchData(data);
      return data;
    })
    .catch((error) => { 
      console.log(error);
    })
  }, []);

  return (
    <div className="app">
      <div className="container">
        <Card 
          title="Card title"
          img={fetchData[9]?.source_url} 
          body="Ater ignis fusce fume, te evoco ut potentium tuas monstras. Cupidibus flamis hic veni. Caelo sub isto hanc arborem consumo. Lucem tenebrasque, tuam monstra. Impetuum tuum evoco ad devorandum, anc omnes hospitas devora." />
      </div>
    </div>
  );
}

export default App;
