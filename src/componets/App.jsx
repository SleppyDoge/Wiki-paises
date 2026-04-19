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
    </>
  )
}

export default App;
