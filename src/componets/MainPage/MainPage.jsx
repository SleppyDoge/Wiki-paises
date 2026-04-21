import './MainPage.css'
import { useEffect, useState } from 'react';
import Footer from './Footer/Footer';
import Header from './Header/Header';
import CardList from './CardList/CardList';
import Search from './Search/Search';
import countriesService from '../../services/RestCountries/countries.service';

function App() {
  const [countries, setCountries] = useState([])

  //inicializacao
  useEffect(() => {
    async function fetchDataAll(){
      const resultCountries = await countriesService.getAllCountriesForCards()
      let id = 0
      resultCountries.map((c) => {
        id = id + 1;
        c.id = id
        return c
      })
      setCountries(resultCountries)
    }
    fetchDataAll()

  }, [])

function idWrapper(args){
        let id = 0
        args.map((c) => {
        id = id + 1;
        c.id = id
        return c
      })
      setCountries(args)
}


  return (
    <>
    <Header changeCountries={idWrapper}/>
    <Search changeCountries={idWrapper} actualCountries={countries}/>
    <CardList countriesArray={countries}/>
    <Footer />
    </>
  )
}

export default App;