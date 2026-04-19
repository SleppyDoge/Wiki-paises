import "./Header.css"

// faz a troca dos paises por regiao
function internalCountriesChange(region) {
    console.log(region);
    // Apos pegar o resultado, trocar os paises
    // changeCountries(countriesResult)
}

function Header({changeCountries}) {
    return (
        <>
            <header className="header-background">
                <h1 className="header-titulo">
                    WikiPaíses
                </h1>
                <div>
                    <nav>
                        <ul>
                            <li onClick={() => {internalCountriesChange("europe")}}>Europa</li>
                            <li onClick={() => {internalCountriesChange("america")}}>Americas</li>
                            <li onClick={() => {internalCountriesChange("asia")}}>Asia</li>
                            <li onClick={() => {internalCountriesChange("africa")}}>Africa</li>
                            <li onClick={() => {internalCountriesChange("oceania")}}>Oceania</li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    );
}

export default Header;