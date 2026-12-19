import React from 'react'
import Card from './Card'
import a from "../assets/image.png"
import {useNavigate} from 'react-router-dom'
export default function Product() {
  const nav=useNavigate();
  return (
    <>Product
    <button onClick={()=>nav("/")}>Home</button>
    <div style={{display:'flex',gap:"20px"}

    }>
 
<Card img={a} name={"Cycle"} price={"$5666"}/>
<Card img={a} name={"Bag"} price={"$4222"}/>
<Card img={a} name={"Pc"} price={"$888"}/>
<Card img={a} name={"Watch"} price={"$454"}/>
    </div>
    </>
  )
}
