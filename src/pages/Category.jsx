import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function Category() {
  let {catId}=useParams()
  let [data, setData]=useState([])
  useEffect(()=>{
          fetch(`https://dummyjson.com/products/category/${catId}`).then(a=>a.json()).then(b=>setData(b.products))
      },[catId])
  return (
    <div>
      <div className='container'>
              <h3>{catId} PRODUCTS</h3>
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

export default Category
