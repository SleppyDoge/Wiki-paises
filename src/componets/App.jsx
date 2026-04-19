import './App.css'
import { useEffect, useState } from 'react';
import Footer from './Footer/Footer';
import Header from './Header/Header';

function App() {
  const [countries, setCountries] = useState([]) 

  return (
    <>
    {/* <Header changeCountries={setCountries}/> */}
    <Card />
    {/* <Footer /> */}
    </>
  )
}

export default App;
