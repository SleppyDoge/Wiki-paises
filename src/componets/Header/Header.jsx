import countriesService from "../../services/RestCountries/countries.service";
import "./Header.css"



function Header({changeCountries}) {

    // faz a troca dos paises por regiao
    async function internalCountriesChange(region) {
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getRegionForCards(region); // Retorna promise
        //Fazer um teste com o console
        changeCountries(regionResult)
    }

    async function setCountriesAll() {
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getAllCountriesForCards(); // Retorna promise
        //Fazer um teste com o console
        changeCountries(regionResult)
    }



    return (
        <>
            <header className="header-background">
                <h1 className="header-titulo" onClick={() => {setCountriesAll()}}>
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