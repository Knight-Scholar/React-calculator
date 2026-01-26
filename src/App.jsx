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

      console.log('nwnwwnwhhhhhhhhhhhhh:::: ',newValue);
      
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
    <div className="bg-neutral-900 rounded-2xl ">
      <h1 className='text-5xl'>React Calculator</h1>
          {input  || "0" }
         <div className="grid grid-cols-6 gap-0.5 text-4xl">
            <button className="bg-red-600 col-start-6 rounded-lg p-2 m-2"
            onClick={handleClear}
          >
            Clear
          </button> 
          {buttons.map((btn, i) => (
            <button className="bg-neutral-800 rounded-lg text-inherit p-2 m-2 hover:bg-[#646cff] cursor-pointer "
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

 