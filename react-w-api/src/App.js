import Card from './components/Card';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import EmptyState from './components/EmptyState';
import useFetch from './hooks/useFetch';
import './App.scss';

const API_URL = 'https://djhabibeats.com/wp-json/wp/v2/media';

function App() {
  const { data: fetchData, isLoading, error } = useFetch(API_URL);

  return (
    <div className="app">
      <div className="container">
        {isLoading && <LoadingState />}
        {error && <ErrorState message={error} />}
        {!isLoading && !error && (!fetchData || fetchData.length === 0) && <EmptyState />}
        {!isLoading && !error && fetchData && fetchData.length > 0 && (
          <>
            {fetchData.map((item, index) => (
              <Card
                key={item.id || `card-${index}`}
                title={`Card ${index + 1}`}
                img={item?.source_url}
                body="Ater ignis fusce fume, te evoco ut potentium tuas monstras. Cupidibus flamis hic veni. Caelo sub isto hanc arborem consumo. Lucem tenebrasque, tuam monstra. Impetuum tuum evoco ad devorandum, anc omnes hospitas devora."
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
