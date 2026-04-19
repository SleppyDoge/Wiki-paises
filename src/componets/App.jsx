import './App.css'
import { useEffect, useState } from 'react';
import Footer from './Footer/Footer';
import Header from './Header/Header';

function App() {
  const [countries, setCountries] = useState([]) 

  function writeNames(countriesNames){
  }

  return (
    <>
    <Header changeCountries={setCountries}/>
    <p>Teste: {countries.map(c => c.name.common).join(', ')}</p>
    </>
  )
}

export default App;
