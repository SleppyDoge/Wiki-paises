import { useEffect, useState } from "react";
import "./Card.css"
import countriesService from "../../services/RestCountries/countries.service";

function Card({countryInfo}){

    //Gard clause, nao renderizado ate chegar
    if (!countryInfo || !countryInfo.flags) return null;

    // countryInfo tem que ter nome, regiao, capital, populacao e flag
    return (
        <>
            <img src={countryInfo.flags.svg} alt={countryInfo.name.common} height={300}/>
            <div>
            <h1>{countryInfo.name.common}</h1>
            <span> {countryInfo.region} </span>
            </div>
            <div>
                <img src="src\assets\imgs\location_on_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="" />
                <span> {countryInfo.capital[0]} </span>
            </div>
            <div>
                <img src="src\assets\imgs\account_circle_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="" />
                <span> {(countryInfo.population/1000000).toFixed(2)}M Residents</span>
            </div>
        </>
    )
}

export default Card;