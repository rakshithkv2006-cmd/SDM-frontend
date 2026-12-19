  //import
 //function
 // export
 
 import React from "react";
 import Rakshith from "./components/Rakshith"
 import{BrowserRouter,Routes,Route}from "react-router-dom"
import Home from "./components/Home";
import About from "./components/about";
 import Products from "./components/Products";
import State from "./components/State";
import Formcomp from "./components/Formcomp";
 function app(){
  //javascript
return(
  //design html code
  <>
    <BrowserRouter> 
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/SDM"element={<About/>}/>
      <Route path="/product"element={<Products/>}/>
    <Route path="/state"element={<State/>}/>
    <Route path="/form" element={<Formcomp/>}/>
    </Routes>

    </BrowserRouter>
    
  </>  
)
 }
 export default app;