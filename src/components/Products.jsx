import React from 'react'
import Rakshith from './Rakshith'
import Screenimg from '../assets/image.png'
import { useNavigate } from 'react-router-dom'

export default function Products() {
  const nav= useNavigate()
  return (
    <>
    <div style={{display:'flex',justifyContent:'center',alignContent:'center',gap:'50px'}}>
     <button onClick={ ()=> nav("/SDM") }>About</button>
      <button onClick={()=>nav("/")}>Products</button>
     <Rakshith image={Screenimg} name={"asha"}price={"33535"}/>
     <Rakshith image={Screenimg} name={"raya"}price={"525252"}/>
     <Rakshith image={Screenimg} name={"jack"}price={"52522"}/>
     <Rakshith image={Screenimg} name={"pro"}price={"52522"}/>
     <Rakshith image={Screenimg} name={"game"}price={"2000"}/>
     </div>
     
    
    </>
  )
}
