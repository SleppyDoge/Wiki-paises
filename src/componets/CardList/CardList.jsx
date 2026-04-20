import Card from "../Card/Card";

function CardList({countries}) {
    return countries.map(c => <Card {...c}/>)
}

export default CardList