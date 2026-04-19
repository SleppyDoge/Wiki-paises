import './App.css'
import { useEffect, useState } from 'react';
import Footer from './Footer/Footer';
import Header from './Header/Header';

function App() {
  const [countries, setCountries] = useState([]) 

  function quickWrapper(regionResult){
    console.log("Passado pelo Wrapper")
    console.log(regionResult);
    setCountries(regionResult);
  }

  return (
    <>
    <Header changeCountries={quickWrapper}/>
    </>
  )
}

export default App;
