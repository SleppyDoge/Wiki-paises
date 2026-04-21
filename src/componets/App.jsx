import MainPage from "./MainPage/MainPage"
import DetailsPage from "./DetailsPage/DetailsPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={ <MainPage /> }/>
                <Route path="/country/:code" element={<DetailsPage />}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App;