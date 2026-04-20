import './App.css'
import { useEffect, useState } from 'react';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import Card from './Card/Card';
import CardList from './CardList/CardList';
import countriesService from '../services/RestCountries/countries.service';

function App() {
  const [countries, setCountries] = useState([])


  return (
    <>
    {/* <Header changeCountries={setCountries}/> */}
    {/* <Footer /> */}
    </>
  )
}

export default App;
