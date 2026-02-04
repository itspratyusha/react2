import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Details() {
  let{id}=useParams()
  let[data,setData]=useState([])
   useEffect(()=>{
          fetch(`https://dummyjson.com/products/${id}`). then(a=>a.json()).then(b=>setData(b))
      },[id])
  return (
    <div>
      <div className="container">
        <h2>Details of {data.title}</h2>
        <img src={data.thumbnail} alt="" />
        <p>{data.description}</p>
      </div>
    </div>
  )
}

export default Details
