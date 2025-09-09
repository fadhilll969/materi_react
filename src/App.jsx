
import './App.css'
import Header from './component/Header'
import Hero from './component/hero'
import Footer from './component/footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Tabel from './component/tabel'

function App() {
  
  return (
    <>
    <Routes>
    <Route path="/" element={<Tabel />}/>
    </Routes>
    </>
  );
}

export default App

