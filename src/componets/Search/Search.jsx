import { useState } from "react";
import "./Search.css"
import countriesService from "../../services/RestCountries/countries.service";

function Search({changeCountries, actualCountries}){

    const [searchText, setSearchText] = useState("")


    // faz a troca dos paises por regiao
    async function internalCountriesChange(region) {
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getRegionForCards(region); // Retorna promise
        //Fazer um teste com o console
        console.log(regionResult)

        changeCountries(regionResult)
    }

    async function setCountriesAll() {
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getAllCountriesForCards(); // Retorna promise
        //Fazer um teste com o console
        console.log(regionResult)
        changeCountries(regionResult)
    }

    function solveChange(value) {
        if(value == "all"){
            setCountriesAll()
        }
        else{
            internalCountriesChange(value)
        }
    }

    async function filterByName(name){
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getAllCountriesForCards(); // Retorna promise
        changeCountries(regionResult.filter((c) => c.name.common == name))
    }


    return (
        <>
        <h2 className="search-title">Explore the Atlas</h2>
        <p className="search-text">A CURATED DIGITAL ARCHIVE OF SOVEREIGN NATIONS AND CULTURES.</p>
        <div className="input-area">
            <div className="search-bar-area">

            <input 
            type="text" 
            name="search-input" 
            id="search-bar" 
            className="input-search-bar"
            placeholder="Search by nation, capital or history..."
            onChange={(v) => setSearchText(v.target.value)}/>
            <button className="submit-button" onClick={() => filterByName(searchText)}>
                <svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M790.67-89.33 525-354.33q-29 22-68.17 34.66Q417.67-307 372-307q-116 0-196.83-80.83-80.84-80.84-80.84-195.5 0-114.67 80.84-195.5 80.83-80.84 196.16-80.84 114.67 0 195.17 80.84Q647-698 647-583.33q0 45.33-12.33 83.5-12.34 38.16-35.67 70.16L865.67-164l-75 74.67ZM371.33-411.67q72 0 121.5-49.83t49.5-121.83q0-72-49.5-121.84Q443.33-755 371.33-755t-122.16 49.83Q199-655.33 199-583.33t50.17 121.83q50.16 49.83 122.16 49.83Z"/></svg>
            </button>
            </div>
            <select 
            name="select-input" 
            id="select-bar"
            className="input-select"
            onChange={v => solveChange(v.target.value)}>
                <option value="all">All Continents</option>
                <option value="europe">Europe</option>
                <option value="americas">Americas</option>
                <option value="asia">Asia</option>
                <option value="africa">Africa</option>
                <option value="oceania">Oceania</option>

            </select>
        </div>
        </>
    )
}

export default Search;