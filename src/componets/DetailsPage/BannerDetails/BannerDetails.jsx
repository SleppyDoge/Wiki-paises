import "./BannerDetails.css"

function BannerDetails({countryInfo}) {

    //Guard clause, nao renderizado ate chegar
    if (!countryInfo || !countryInfo.flags) return null;
    console.log(countryInfo)

    return (
        <>
        <div className="column-container">

            <img 
            className={`img-flag ${countryInfo.name.common}`}
            src={countryInfo.flags.svg} 
            alt={countryInfo.flags.alt} />

            <h2 className="official-name">
                {countryInfo.name.official}
            </h2>
            <h3 className="common-name">
                {countryInfo.name.common}
            </h3>
        </div>
        </>
    )
}

export default BannerDetails;