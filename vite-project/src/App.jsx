import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductPage from "./ProductPage.jsx";
import Section1 from "./section1/section1.jsx";
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Section1 />} />
                <Route path="/product" element={<ProductPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
