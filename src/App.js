import "./App.css";
import React, { useState, useEffect } from 'react';
import Axios from 'axios';


function App() {
  const [catFact, setCatFact] = useState('');

  const fetchCatFact = () => {
    Axios.get('https://catfact.ninja/fact').then((res) => {
      setCatFact(res.data.fact);
    });
  };

  useEffect(() => {
    fetchCatFact();
  }, []); 

  return (
    <div className="App">
      <h1>Random Cat Fact</h1>
      <button onClick={fetchCatFact}>Generate Cat Fact</button>
      <p>{catFact}</p>
    </div>
  );
}

export default App;