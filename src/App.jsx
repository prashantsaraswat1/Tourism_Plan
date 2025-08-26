import { useState } from 'react'
import './App.css'
import data from './Data';
import Tours from './Components/Tours';

// import your tours data.
// import a Tours component (responsible for listing all the tour cards).

function App() {
  
  const[tours, setTours] = useState(data);

  // tours holds the current tours available.

  // Initially, it is equal to the full data you imported.

  function removeTour(id) {

    const newTours = tours.filter(tour => tour.id !== id);
    setTours(newTours);
  }

  // create a removeTour function.

  // It filters out the tour whose id matches.

  // Then it updates your tours state with the new list.

  // (This triggers a React re-render — and the tour disappears!)

  if(tours.length === 0) {

    return(

      <div className='refresh'>

        <h2>No Tours Left</h2>

        <button className='btn-white' onClick={() => setTours(data)}>Refresh</button>

      </div>
    );
  }

  // If no tours are left (i.e., tours.length === 0):

  // Show a message: "No Tours Left"

  // Show a button to refresh (reset tours back to original data).

  return (
    <div className='App'>

      <Tours tours={tours} removeTour={removeTour}></Tours>

    </div>
  );
}

// Pass tours and removeTour as props to the Tours component.

export default App
