import "./Details.css"
import countriesService from "../../services/RestCountries/countries.service";
import { useEffect, useState } from "react";
import Footer from "../MainPage/Footer/Footer";
import HeaderDetails from "./HeaderDetails/HeaderDetails";
import BannerDetails from "./BannerDetails/BannerDetails";
import CardDetails from "./CardDetails/CardDetails"

function Details() {

    const [countryData, setCountryData] = useState({})

    useEffect(() => {
        async function fetchData(code) {
            const countryDataTemp = await countriesService.getCountryByCode(code)
            setCountryData(countryDataTemp[0])
        }
        fetchData("BRA")
    }, [])
    

    return (
        <>
        <HeaderDetails />
        <BannerDetails countryInfo={countryData}/>
        <CardDetails countryInfo={countryData}/>
        {/* <Footer /> */}
        </>
    )
}

export default Details;