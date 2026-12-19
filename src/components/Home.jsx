 import React from 'react'
 import { useNavigate }from"react-router-dom"
 
 export default function Home() {
  const nav=useNavigate();
  // const  fnmane=()=>{

   //}
   return (
     <div>Home
      <button onClick={ ()=> nav("/SDM") }>About</button>
      <button onClick={()=>nav("/product")}>Products</button>
    <button onClick={()=>nav("/state")}>state</button>
     <button onClick={()=>nav("/form")}>from</button>
     </div>


   )
 }
 