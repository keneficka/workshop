import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navigation from "./components/Navigation"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import CosmicCode from "./pages/CosmicCode"


function App() {


    return (
        <BrowserRouter>
            <Navigation/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/cosmic-code" element={<CosmicCode/>}/>
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}

export default App
