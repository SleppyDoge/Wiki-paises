import Card from "../Card/Card"
import "./CardList.css"

function CardList({countriesArray}) {


    return (
        <>
        <div className="container-container">
            <div className="card-list-container">
                {countriesArray.map(c => <Card countryInfo={c} key={c.id}/> )}
            </div>
        </div>
        </>
    )
}

export default CardList;