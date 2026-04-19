import './App.css'
import countriesService from "../services/RestCountries/countries.service"
import { useEffect, useState } from 'react';

function App() {

let [country, setCountry] = useState("")
let [change, setChange] = useState(1)

useEffect(() => {
  countriesService.getCountryByName("brazil").then(response => {
    setCountry(response[0].name.common)
  })
}, [country]);

  return (
    <>
    <h1>Titulo</h1>
    <p>{country}</p>
    </>
  )
}

export default App;
