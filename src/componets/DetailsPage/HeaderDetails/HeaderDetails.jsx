import { useNavigate } from "react-router-dom";
import countriesService from "../../../services/RestCountries/countries.service";
import "./HeaderDetails.css"



function HeaderDetails({changeCountries}) {

    const navigate = useNavigate()

    return (
        <>
            <header className="header-background">
                <h2 className="header-voltar" onClick={() => navigate("/")}>
                    ←Voltar para a lista
                </h2>
                <h1 className="header-titulo">
                    WikiPaíses
                </h1>
                <div>
                    <nav>
                        <ul className="header-list">
                            <li tabIndex={0} >Europa</li>
                            <li tabIndex={1}  >Americas</li>
                            <li tabIndex={2} >Asia</li>
                            <li tabIndex={3} >Africa</li>
                            <li tabIndex={4}  >Oceania</li>
                        </ul>
                    </nav>
                </div>
            </header>
        </>
    );
}

export default HeaderDetails;