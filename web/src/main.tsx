
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
function Shell(){return(<><header><Link to="/">Store</Link></header><Routes><Route path="/" element={<Home/>}/></Routes></>)};
ReactDOM.createRoot(document.getElementById('root')!).render(<BrowserRouter><Shell/></BrowserRouter>)
