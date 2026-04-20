import "./Search.css"

function Search(){
    return (
        <>
        <h2 className="search-title">Explore the Atlas</h2>
        <p className="search-text">A CURATED DIGITAL ARCHIVE OF SOVEREIGN NATIONS AND CULTURES.</p>
        <div className="input-area">
            <input 
            type="search" 
            name="search-input" 
            id="search-bar" 
            className="input-search-bar"
            placeholder="Search by nation, capital or history..."
            />
            <select 
            name="select-input" 
            id="select-bar"
            className="input-select">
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