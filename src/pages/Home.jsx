import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Home() {
    let[data,setData]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products").then(a=>a.json()).then(b=>setData(b.products))
    },[])
  return (
    <div>
      <div className='container'>
        <h3>ALL PRODUCTS</h3>
        <div className='row'>
            {data.map((a)=>(
        <div className='col-lg-3 border p-2'> 
             <img src={a.thumbnail} alt="" />
            <p><Link to={`/details/${a.id}`}>{a.title}</Link></p>
        </div>
        ))}
        </div>
      </div>
    </div>
  )
}

export default Home
