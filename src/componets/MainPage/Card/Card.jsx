import { useEffect, useState } from "react";
import "./Card.css"
import countriesService from "../../../services/RestCountries/countries.service";
import { useNavigate } from "react-router-dom";

function Card({countryInfo}){

    //Guard clause, nao renderizado ate chegar
    if (!countryInfo || !countryInfo.flags) return null;

    const navigate = useNavigate()

    // countryInfo tem que ter nome, regiao, capital, populacao e flag
    return (
        <>
        <div className="card-container" onClick={() => navigate(`/country/${countryInfo.cca3}`)}>
            <div className="flag-container">
                <div 
                className={`country-flag ${countryInfo.name.common}`} 
                style={{backgroundImage: `url(${countryInfo.flags.svg})`}} ></div>
            </div>
            <div className="country-info-container">
                <div className="country-name-region-capital-container">

                <div className="country-name-region">
                    <h2 className="country-name">
                        {countryInfo.name.common}
                    </h2>
                    <p className={`country-region ${countryInfo.region}`}>
                        {countryInfo.region}
                    </p>
                </div>
                <div className="country-capital-container">
                    <svg className="country-capital-icon" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="15px" fill="#000000"><path d="M538.33-502Q562-525.33 562-560t-23.67-58.33Q514.67-642 480-642t-58 23.67q-23.33 23.66-23.33 58.33T422-502q23.33 23.33 58 23.33T538.33-502ZM480-190.33q123.67-111.34 183.5-197 59.83-85.67 59.83-168 0-109.34-70.66-178.67Q582-803.33 480-803.33q-102 0-172.67 69.33-70.66 69.33-70.66 178.67 0 82.33 60.83 167.5 60.83 85.16 182.5 197.5ZM480-52Q305.67-197 218.83-316.67 132-436.33 132-555.33q0-161.34 105.33-257.34 105.34-96 242.67-96 137.33 0 243 96 105.67 96 105.67 257.34 0 119-87.17 238.66Q654.33-197 480-52Zm0-508Z"/></svg>
                    <p className="country-capital-name">
                        {countryInfo.capital[0]}
                    </p>
                </div>
                </div>


                <div className="country-population-container">
                    <svg className="country-population-icon" xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="15px" fill="#000000"><path d="M13-117.67v-130q0-42.63 22.03-77.26T95.33-378q71.67-32 135.31-47.5Q294.27-441 361.01-441q68.66 0 131.66 15t134 47.67q38.1 17.53 60.55 52.12 22.45 34.59 22.45 78.49v130.05H13Zm775.67 0V-248q0-59.33-28.84-104.17Q731-397 679-435.67 733-427 781.67-413q48.66 14 84.33 32 37.33 19.33 59.17 55.14Q947-290.05 947-244.96v127.29H788.67Zm-547.5-424.5Q194-589.33 194-662.33t47.2-120.17q47.19-47.17 119.83-47.17t120.14 47.17q47.5 47.17 47.5 120.17t-47.34 120.16Q434-495 361.17-495q-72.84 0-120-47.17Zm486.55-.5Q680.1-495 607.55-495q-12.09 0-25.65-2.33-13.57-2.34-27.9-7.34 27-29.33 40.33-69.51 13.34-40.19 13.34-88 0-47.82-13.44-87.14T554-820.09q13-4.58 26.49-7.08 13.5-2.5 26.85-2.5 72.39 0 120.19 47.66t47.8 119.67q0 72.01-47.61 119.67ZM117.67-222.33h486.66v-21q0-13.58-8.16-25.96-8.17-12.39-20.5-17.71-61.34-27-109.34-37.83-48-10.84-105.33-10.84-55.33 0-105.33 10.84-50 10.83-110 37.83-11.67 5.23-19.84 17.64-8.16 12.41-8.16 26.03v21ZM414.83-608.7q21.5-21.37 21.5-53.5 0-32.13-21.36-53.63-21.37-21.5-53.5-21.5-32.14 0-53.64 21.36-21.5 21.37-21.5 53.5 0 32.14 21.37 53.64t53.5 21.5q32.13 0 53.63-21.37ZM361-222.33Zm0-440.34Z"/></svg>
                    <p className="country-population-number">
                        {parseInt(countryInfo.population) > 1000000? (countryInfo.population/1000000).toFixed(2) + " M" : (countryInfo.population/1000).toFixed(2) + " K"} RESIDENTS
                    </p>
                </div>
            </div>
        </div>
        </>
    )
}

export default Card;