import './App.css'
import { useEffect, useState } from 'react';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import Card from './Card/Card';
import CardList from './CardList/CardList';
import countriesService from '../services/RestCountries/countries.service';

function App() {
  const [countries, setCountries] = useState([])


  //usado temporariamente para testar Card
  const [country, setCountry] = useState([])
  useEffect(() => {
    async function fetchData(name) {
      const countryResult = await countriesService.getCountryByName("switzerland")
      setCountry(countryResult[0])
      console.log(countryResult)
    }
    fetchData();
  }
  
  , [])


  return (
    <>
    {/* <Header changeCountries={setCountries}/> */}
    <Card countryInfo={country}/>
    {/* <Footer /> */}
    </>
  )
}

export default App;
