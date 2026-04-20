import countriesService from "../../../services/RestCountries/countries.service";
import "./Header.css"



function Header({changeCountries}) {

    // faz a troca dos paises por regiao
    async function internalCountriesChange(region) {
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getRegionForCards(region); // Retorna promise
        //Fazer um teste com o console
        console.log(regionResult)

        changeCountries(regionResult)
    }

    async function setCountriesAll() {
        // Usar service para pedir informacoes relevantes aos cards a API ()
        const regionResult = await countriesService.getAllCountriesForCards(); // Retorna promise
        //Fazer um teste com o console
        console.log(regionResult)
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
                        <ul className="header-list">
                            <li tabIndex={0} onClick={() => {internalCountriesChange("europe")}}>Europa</li>
                            <li tabIndex={1} onClick={() => {internalCountriesChange("america")}}>Americas</li>
                            <li tabIndex={2} onClick={() => {internalCountriesChange("asia")}}>Asia</li>
                            <li tabIndex={3} onClick={() => {internalCountriesChange("africa")}}>Africa</li>
                            <li tabIndex={4} onClick={() => {internalCountriesChange("oceania")}}>Oceania</li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    );
}

export default Header;