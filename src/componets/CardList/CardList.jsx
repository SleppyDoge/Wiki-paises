import { useState } from "react";
import Card from "../Card/Card"
import "./CardList.css"

function CardList({countriesArray}) {
    
    const [pages, setPages] = useState(1)

    return (
        <>
        <div className="container-container">
            <div className="card-list-container">
                {countriesArray.filter(c => c.id >= pages && c.id < pages + 8).map(c => <Card countryInfo={c} key={c.id} className="child"/> )}
            </div>
        </div>
        <span className="paginator">
            <span onClick={() => {pages > 1? setPages(pages - 1): setPages(pages)}}>Previous</span>
            <span>Page {pages} of {Math.ceil(countriesArray.length/8)}</span>
            <span onClick={() => {pages < Math.ceil(countriesArray.length/8)? setPages(pages + 1): setPages(pages)}}>Next</span>
        </span>
        </>
    )
}

export default CardList;