import { useEffect, useState } from "react";
import Card from "../Card/Card"
import "./CardList.css"

function CardList({countriesArray}) {

    const [pages, setPages] = useState(1)
    const [pageNumber, setPageNumber] = useState(1)

    useEffect(() => {
        console.log("Estou Aqui")
        console.log(countriesArray)
        setPages(1)
        setPageNumber(1)
    }, [countriesArray])

    function generateCards(countriesForCards){
        if(countriesArray.length > 0){
            return countriesArray.filter(c => c.id >= pages && c.id < pages + 8)
                .map(c => <Card countryInfo={c} key={c.id} className="child"/> )
        }
        return <h3 className="error-message">Não foi encontrado nenhum pais correspondente a sua busca</h3>
    }

    return (
        <>
        <div className="container-container">
            <div className="card-list-container">
                {generateCards(countriesArray)}
            </div>
        </div>
        <span className="paginator">
            <span 
            className="prev-click"
            onClick={() => {
                if(pages > 1){setPages(pages - 8); setPageNumber(pageNumber - 1)}else{setPages(pages); setPageNumber(pageNumber)}
                }}>
                Previous
            </span>
            <span>
                Page {pageNumber} of {Math.ceil(countriesArray.length/8)}
            </span>
            <span 
            className="next-click"
            onClick={() => {
                if(pages < Math.ceil(countriesArray.length) - 8){setPages(pages + 8); setPageNumber(pageNumber + 1)}else{setPages(pages); setPageNumber(pageNumber)}}}>
                Next
            </span>
        </span>
        </>
    )
}

export default CardList;