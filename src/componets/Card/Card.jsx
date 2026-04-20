import { useEffect, useState } from "react";
import "./Card.css"
import countriesService from "../../services/RestCountries/countries.service";

function Card({countryInfo}){

    //Gard clause, nao renderizado ate chegar
    if (!countryInfo || !countryInfo.flags) return null;

    // countryInfo tem que ter nome, regiao, capital, populacao e flag
    return (
        <>
        </>
    )
}

export default Card;