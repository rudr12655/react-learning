
import "./App.css"
 import Title from "./Title.jsx";
import ProductTab from "./ProductTab.jsx";


function App() {
   
 
return(
   <div>
    <h1>This is my app component</h1>
    <p> inside app component we have :</p>
    <Title />
    <Description/>
    <ProductTab/>
   

  </div>

) ;
}
 


function Description(){
  return <h2>I am the Description</h2>
  
}

export default App;
