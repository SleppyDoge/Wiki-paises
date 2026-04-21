import "./CardDetails.css"

function CardDetails({countryInfo}) {

    if (!countryInfo || !countryInfo.flags) return <p>Carregando</p>;
    console.log(countryInfo)

    function formatCurrency(data) {
    return Object.entries(data).map(([code, { name, symbol }]) => {
        const currencyName = name.split(' ').at(-1);
        return `${currencyName} - ${code} - ${symbol}`;
    });
    }

    function formatLanguage(languagesObj) {
    // Object.entries transforma { por: "Portuguese" } em [["por", "Portuguese"]]
    return Object.entries(languagesObj).map(([code, name]) => {
        return `${name} - ${code.toUpperCase()}`;
    });
    }

    return (
        <>
        <div className="both-cards">
            <div className="card-column">
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M82-82v-635.33h244.67V-779L480-931l154 152v225.67h244.67V-82H82Zm104.67-104.67H284V-284h-97.33v97.33Zm0-164H284V-448h-97.33v97.33Zm0-164H284V-612h-97.33v97.33Zm244.66 328h97.34V-284h-97.34v97.33Zm0-164h97.34V-448h-97.34v97.33Zm0-164h97.34V-612h-97.34v97.33Zm0-164h97.34V-776h-97.34v97.33Zm244.67 492h97.33V-284H676v97.33Zm0-164h97.33V-448H676v97.33Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            CAPITAL
                        </div>
                        <div className="card-info-information">
                            {countryInfo.capital}
                        </div>
                    </div>
                </div>
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M314.32-85.67q-77.99-33.66-136.35-91.81-58.37-58.14-92-136.06-33.64-77.93-33.64-166.53t33.64-166.45q33.63-77.85 92-136 58.36-58.15 136.41-92.15 78.06-34 166.8-34 88.74 0 166.21 34 77.47 34 135.71 92 58.23 58 91.9 135.99 33.67 78 33.67 166.67 0 88.68-33.61 166.6-33.6 77.93-91.92 136.13-58.32 58.21-135.89 91.74Q569.67-52 480.99-52q-88.67 0-166.67-33.67ZM440-158v-79.67q-34 0-56.85-24.44-22.85-24.45-22.85-57.78v-41.44l-193.97-194q-4.33 19-6.5 37-2.16 18-2.16 36.77 0 123.23 80.16 216.4Q318-172 440-158Zm279.4-102.67q41.6-45 62.77-102.21 21.16-57.21 21.16-118.84 0-99.8-54.5-181.54t-146.5-119.07v16q0 33.09-23.93 57.38-23.93 24.28-56.94 24.28H440v82.04q0 16.96-12.83 27.8Q414.33-564 397.37-564h-78.7v82h244.66q16.52 0 27.76 12.6 11.24 12.59 11.24 28.99V-320H642q27.33 0 48.47 16.5 21.13 16.5 28.93 42.83Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            CONTINENT
                        </div>
                        <div className="card-info-information">
                            {countryInfo.continents[0]}
                        </div>
                    </div>
                </div>
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M308.67-308.67 584.33-375l66.34-275.67L375-584.33l-66.33 275.66ZM479.61-450q-11.94 0-20.78-9.23-8.83-9.22-8.83-21.16t9.23-20.78q9.22-8.83 21.16-8.83t20.78 9.23q8.83 9.22 8.83 21.16t-9.23 20.78q-9.22 8.83-21.16 8.83Zm.66 398q-89.58 0-167.41-33.42-77.83-33.41-135.93-91.51-58.1-58.1-91.51-135.88Q52-390.6 52-480.24t33.42-167.52q33.41-77.88 91.4-135.68 58-57.8 135.83-91.51 77.84-33.72 167.54-33.72 89.69 0 167.65 33.67 77.96 33.66 135.71 91.37 57.74 57.71 91.43 135.72 33.69 78.02 33.69 167.73 0 89.68-33.72 167.5-33.71 77.82-91.51 135.71-57.8 57.89-135.69 91.43Q569.85-52 480.27-52Zm-.06-104.67q136.46 0 229.79-93.54 93.33-93.54 93.33-230 0-136.46-93.21-229.79-93.22-93.33-229.68-93.33t-230.12 93.21q-93.65 93.22-93.65 229.68t93.54 230.12q93.54 93.65 230 93.65ZM480-480Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            SUBREGION
                        </div>
                        <div className="card-info-information">
                            {countryInfo.subregion}
                        </div>
                    </div>
                </div>
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M210.33-94.33q-48.66 0-82.33-33.67t-33.67-82.33v-534.34q0-51.33 47.5-71 47.5-19.66 84.5 17.34l59 58.66L227-681.33l29.67 29.66L315-710l110.33 110.33L367-541.33l29.67 29.66L455-570l111 111-58.33 58.33L537.33-371l58.34-58.33L706-319l-58.33 58.33L677.33-231l58.34-58.33L791-233.67q39 39 18.67 89.17Q789.33-94.33 736-94.33H210.33Zm15.34-131.34h376l-376-376v376Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            AREA
                        </div>
                        <div className="card-info-information">
                            {countryInfo.area} km²
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-column">
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M-13.33-226.67v-69.95q0-46.42 46.33-74.9Q79.33-400 153.58-400h10.59q4.5 0 10.16.44-12.33 21.89-18.45 45.4-6.12 23.5-6.12 49.04v78.45H-13.33Zm240 0V-305q0-35 18-64.33 18-29.34 52.33-50.67 34.33-21.33 80.86-32.33t101.94-11q56.48 0 102.51 11 46.03 11 80.69 32.33 34.33 21.33 52.33 50.67 18 29.33 18 64.33v78.33H226.67Zm583.33 0v-78.62q0-26.32-6-49.78-6-23.47-17.33-44.44 5.66-.49 10.37-.49h9.63q75.53 0 121.1 28.32 45.56 28.32 45.56 75.35v69.66H810Zm-477.33-89h295v-4q-12.34-25.66-52.34-40.66-40-15-95.16-15-55.17 0-95.34 15.33-40.16 15.33-52.16 41v3.33ZM153.22-430q-33.55 0-57.39-24.01Q72-478.03 72-511.75q0-34.25 23.88-57.92 23.88-23.66 57.41-23.66 34.04 0 58.04 23.64t24 58q0 33.36-23.77 57.52Q187.78-430 153.22-430Zm653.33 0q-33.55 0-57.38-24.01-23.84-24.02-23.84-57.74 0-34.25 23.88-57.92 23.88-23.66 57.41-23.66 34.05 0 58.05 23.64t24 58q0 33.36-23.78 57.52Q841.12-430 806.55-430Zm-326.22-62.33q-55.69 0-94.68-38.99-38.98-38.98-38.98-94.67 0-56.01 38.98-94.51 38.99-38.5 94.68-38.5 56 0 94.5 38.5t38.5 94.51q0 55.69-38.5 94.67-38.5 38.99-94.5 38.99Zm.4-88.67q18.27 0 31.44-13.3 13.16-13.31 13.16-32.17t-13.39-31.7Q498.55-671 480.23-671q-18.9 0-31.9 12.93t-13 32.04q0 18.36 12.9 31.7 12.9 13.33 32.5 13.33Zm-.4 265.33Zm-.33-310Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            POPULATION
                        </div>
                        <div className="card-info-information">
                            {countryInfo.population}
                        </div>
                    </div>
                </div>
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="m444.33-52 186-518h138.34L954-52H840.33l-31-83.33H587L556-52H444.33ZM148-165l-74.33-74.33 196.66-196q-53.66-56.34-88.33-108.5-34.67-52.17-51.33-99.5H250q10.67 28.33 35 61.66 24.33 33.34 60.33 71.34 39.67-43.67 74-103.34 34.34-59.66 48.67-109.66H6.67v-105.34h286.66v-80h105.34v80h286.66v105.34H582.67Q563-651.67 517.83-572.67q-45.16 79-100.16 137.67l60 61-40.34 112.33-94.66-98L148-165Zm473.33-69h153.34L698-445.33 621.33-234Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            LANGUAGES
                        </div>
                        <div className="card-info-information">
                            {formatLanguage(countryInfo.languages)}
                        </div>
                    </div>
                </div>
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M609-311h160v-160h-53.33v106.67H609V-311Zm-128.96-52.33q48.63 0 82.63-34.04 34-34.04 34-82.67t-34.04-82.63q-34.04-34-82.67-34t-82.63 34.04q-34 34.04-34 82.67t34.04 82.63q34.04 34 82.67 34ZM191-485.67h53.33v-106.66H351v-53.34H191v160ZM52-172v-616.67h856.67V-172H52Zm104.67-104.67h646.66v-406.66H156.67v406.66Zm0 0v-406.66 406.66Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            CURRENCY
                        </div>
                        <div className="card-info-information">
                            {formatCurrency(countryInfo.currencies)}
                        </div>
                    </div>
                </div>
                <div className="card-info">
                    <div className="card-icon">
<svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#000000"><path d="M82-513.33v-365.34h364.67v365.34H82Zm104.67-105.34H342v-154.66H186.67v154.66ZM82-82v-364.67h364.67V-82H82Zm104.67-104.67H342V-342H186.67v155.33Zm326.66-326.66v-365.34h365.34v365.34H513.33Zm105.34-105.34h154.66v-154.66H618.67v154.66ZM787.67-82v-91.33h91V-82h-91ZM513.33-355.67v-91h91.34v91h-91.34Zm91.34 91.34v-91.34h91v91.34h-91Zm-91.34 91v-91h91.34v91h-91.34ZM604.67-82v-91.33h91V-82h-91Zm91-91.33v-91h92v91h-92Zm0-182.34v-91h92v91h-92Zm92 91.34v-91.34h91v91.34h-91Z"/></svg>
                    </div>
                    <div className="card-text">
                        <div className="card-info-title">
                            COUNTRY CODE
                        </div>
                        <div className="card-info-information">
                            {countryInfo.cca3}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}

export default CardDetails;