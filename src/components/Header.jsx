import React, { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Category from '../pages/Category'
import Details from '../pages/Details'

function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products/categories"). then(a=>a.json()).then(b=>setData(b))
    })
  return (
    <>
    <header className='py-2'>
        <div className="container d-flex justify-content-between">
            <h2>Online shop</h2>
            <h2>Cart</h2>
        </div>
    </header>

   <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
  <div className="container">
    <a className="navbar-brand" href="#">SHOP</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        {data.slice(0,8).map((a)=>(
            <li className='nav-item'>
                <Link className='nav-link' to={`/category/${a.slug}`}>{a.name}</Link>
            </li>
        ))}
    
      </ul>
    </div>
  </div>
</nav>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/category/:catId' element={<Category/>}/>
        <Route path='/details/:id' element={<Details/>}/>


      </Routes>
    </>
  )
}

export default Header
