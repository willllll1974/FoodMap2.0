import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'
import Login from './Pages/Login.jsx'
import Inicial from './Pages/Inicial.jsx';


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/Inicial" element={<Inicial />} />
            </Routes>
        </BrowserRouter>
    )
}
export default App
