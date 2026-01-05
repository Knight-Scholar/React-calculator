import { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState("");
  const handleClick = (value) => {
    
    setInput((prev) => prev + value);
    // setInput([...input,value])

  };

  const handleEquale = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };
  
  const handleClear = () => setInput("");
    const handlePer = () => setInput(input+"*100");
    const handleDel = () => {

      const newValue = [...input]

      console.log('nwnwwnw:::: ',newValue);
      
      console.log('hehehe::: ',newValue.pop());
            console.log('nwnwwnw:::: ',newValue);
      const x =newValue.join("");

      setInput(x);
    
    };


    
    
    
  const buttons = [
    "7", "8", "9", "-",
    "*", "Del", "6", "5",
    "4", "+", "/", "%",
    "1", "2", "3", ".",
    "0","="
  ];

  return (
    <div className="frame">
      <h1>React Calculator</h1>
          {input  || "0" }
         <div className="bt">
            <button id='ce'
            onClick={handleClear}
          >
            Clear
          </button> 
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={() => {
 switch(btn){
      case "=":{
     return handleEquale()
      }
      case "Del":{
            return  handleDel()
      }
      case "%":{
            return handlePer()
      }
      default: {
            return  handleClick(btn)
      }
    }

              }}
              
            >
              {btn}
            </button>
          ))}
         </div>
    </div>
  );
}
export default App;

 