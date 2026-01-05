    import React from 'react';

    class ErrorBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
      }

      static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI.
        return { hasError: true };
      }

      componentDidCatch(error, errorInfo) {
        // You can also log the error to an error reporting service
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ error, errorInfo });
      }

      render() {
        if (this.state.hasError) {
          // You can render any custom fallback UI
          return (
            <div>
              <h2>Something went wrong.</h2>
              <details style={{ whiteSpace: 'pre-wrap' }}>
                {this.state.error && this.state.error.toString()}
                <br />
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </details>
            </div>
          );
        }

        return this.props.children;
      }
    }

    export default ErrorBoundary;
//    import { useState } from 'react';
// import './App.css';

// function App() {
//   const [input, setInput] = useState("");

//   // Append number or operator to the input
//   const handleClick = (value) => {
//     setInput((prev) => prev + value);
//   };

//   // Clear input
//   const handleClear = () => {
//     setInput("");
//   };

//   // Evaluate the expression
//   const handleEqual = () => {
//     try {
//       // eval calculates the whole string
//       setInput(eval(input).toString());
//     } catch {
//       setInput("Error"); // in case of invalid input
//     }
//   };

//   return (
//     <div className="frame">
//       <h1>React Calculator</h1>
//       <input type="text" value={input} readOnly id="box" />

//       <div className="buttons">
            
//         <button onClick={handleClear} id='ce'>CE</button>
//         {/* Number buttons */}
//         {[1,2,3,4,5,6,7,8,9,0].map(num => (
//           <button key={num} className='grid-container' onClick={() => handleClick(num.toString())}>{num}</button>
//         ))}
        

//         <button onClick={() => handleClick(".")}>.</button>

//         {/* Operator buttons */}
//         {["+", "-", "*", "/"].map(op => (
//           <button key={op} className='grid-container' onClick={() => handleClick(op)}>{op}</button>
//         ))}

//         {/* Clear and equal */}
        
//         <button onClick={handleEqual}>=</button>
        
//       </div>
//     </div>
//   );
// }
// export default App;

// // import { useState, useEffect, useRef  } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'


// // function App() {

// //  const [color, setColor] = useState("");
// //  const [oper, setOper] = useState("");


// // const handleOps =(e) =>{
// //   setOper(e.target.value)
// // setColor(color + e.target.value)    
// // }
// //   function allResult() {
// //     const splitNumbers = color.split(oper);
// //     let x = parseInt(splitNumbers[0]);
// //     let y = 2;
// //     let z = x % y;
// //     let i = parseInt(splitNumbers[1]);
// //     let j = i % y;
// //     if (z == 0 && j == 0) {
// //      return intResult();
// //     } else {
// //      return floatResult();
// //     }


// //   } 

// // const intResult =( )=>{
// //       const splitNumbers = color.split(oper)
 
// //  switch(oper){
// //       case "+":{
// //      return parseInt(splitNumbers[0]) + parseInt(splitNumbers[1])

// //       }
// //       case "*":{
// //             return  parseInt(splitNumbers[0]) * parseInt(splitNumbers[1])

// //       }
// //       case "-":{
// //             return parseInt(splitNumbers[0]) - parseInt(splitNumbers[1])

// //       }
// //       default: {
// //             return parseInt(splitNumbers[0]) / parseInt(splitNumbers[1])

// //       }
// //     }
// // }
// // const floatResult =( )=>{
// //       const splitNumbers = color.split(oper)
 
// //  switch(oper){
// //       case "+":{
// //      return parseFloat(splitNumbers[0]) + parseFloat(splitNumbers[1]) 

// //       }
// //       case "*":{
// //      return parseFloat(splitNumbers[0]) * parseFloat(splitNumbers[1]) 

// //       }
// //       case "-":{
// //      return parseFloat(splitNumbers[0]) - parseFloat(splitNumbers[1]) 

// //       }
// //       default: {
// //      return parseFloat(splitNumbers[0]) / parseFloat(splitNumbers[1]) 

// //       }
// //     }
// // }
// // const handleEqualOps =(e) =>{
// //     // var result =  computeResult()
// //     var result =  allResult()
// //   setColor( result)    
// // }
// // const handleClearOps =(e) =>{
// //  setColor("")
// // }
// // const delOps =(e) =>{
// // let x= color.pop()
// // setColor(x)
// // }
// //   return(
// //      <div className='frame'>
// //        <h1>React Calculator</h1>
// //       <h1> <input type="text" value={color} onChange={handleOps} name="" id="box" /> </h1>

// //       <div className='tes'>
      
// //       <button  type="button" onClick={() => setColor(color + "1")}>1</button>
// //       <button  type="button" onClick={() => setColor(color +"2")}>2</button>
// //       <button  type="button" onClick={() => setColor(color +"3")}>3</button><br />
// //       <button  type="button" onClick={() => setColor(color +"4")}>4</button>
// //       <button  type="button" onClick={() => setColor(color +"5")}>5</button>
// //       <button  type="button" onClick={() => setColor(color +"6")}>6</button><br />
// //       <button  type="button" onClick={() => setColor(color +"7")}>7</button>
// //       <button  type="button" onClick={() => setColor(color +"8")}>8</button>
// //       <button  type="button" onClick={() => setColor(color +"9")}>9</button>
// //       </div>
// //       <div className='tes'> 
// //       <button  type="button" onClick={(e) => handleOps(e)} value={"*"}>*</button>
// //       <button  type="button" onClick={(e) => handleClearOps(e)} id='ce'>CE</button> <br />
// //       <button  type="button" onClick={(e) => handleOps(e)} value={"/"}>/</button>
// //       <button  type="button" onClick={(e) => handleOps(e)} value={"+"}>+</button>
// //       <button  type="button" onClick={(e) => handleOps(e)} value={"-"}>-</button><br />
// //       <button  type="button" onClick={() => setColor(color +".")} >.</button>
// //       <button  type="button" onClick={() => setColor(color + "0")}>0</button>
// //       <button  type="button" onClick={(e) => handleEqualOps(e)}>=</button> <br />
// //             <button  type="button" onChange={(e) => delOps(e)} >DEL</button> <br />

// //       </div>
// //      </div>
     
// //   )
  
// // }

// // export default App

// // const [vote, setVote] = useState('Hello! Muhammad Usman')
// //   const [ip, setip] = useState(calBtn)
// //   const [num2, setNum2] = useState()
// //   const [num1, setNum1] = useState()
// //  const count = useRef(0);

// //   useEffect(() => {
// //     count.current = count.current + 1;
// //   });

// //   const sum = (e) => {
// //     setVote(parseInt(num1) + parseInt(num2))
// //     //setVote('Welcome, Place your voters card at the system camera')
// //   }

// //   return (
// //     <>
      
// //       <div>
// //         <h1>{vote}</h1>

// //         <h3>Enter two numbers in the availabe fields</h3>
// //         <input type='number' placeholder='Enter first Number' id='ip' /> <br /> <br />
// //         {/* <input onChange={(e)=> setcalBtn(e.target.value)} type='number' placeholder='Enter second Number' /> <br /><br /> */}

// //         <input type='button' name='1' value={1} className='calBtn'  />
// //         <input type='button' name='2' value={2} className='calBtn' />
// //         <input type='button' name='3' value={3} className='calBtn' /> <br />
// //         <input type='button' name='4' value={4} className='calBtn' />
// //         <input type='button' name='5' value={5} className='calBtn' />
// //         <input type='button' name='6' value={6} className='calBtn' /><br />
// //         <input type='button' name='7' value={7} className='calBtn' />
// //         <input type='button' name='8' value={8} className='calBtn' />
// //         <input type='button' name='9' value={9} className='calBtn' /><br />
// //         <input type='button' name='0' value={0} className='calBtn' />
// //         <button onClick={(e) => sum(e)}>Sum</button>
// // {/* onClick={()=>setNum1( num1 + "0")} */}

// //     </div>

// //     </>
// //   )

// 
// console.log(input);
//    const x= input[input.length-1];
//    console.log(x);
//    let index = input.lastIndexOf("x");
// console.log(index);

//    setInput(input);
//    console.log(input.splice(index, 1));

//   };
   
   


// //    input.pop();
// // setInput(input);


//   //   const y=input.slice(x);
//   //   setInput(y)
   
//       // setInput([...input,value]);
//     // input.pop();
//     // console.log('nwnwwnw:::: ',newValue);
//     // const newValue = [...input];
//     // console.log('hehehe::: ',newValue.pop());
//       // setInput(input)
    // const x= input[input.length-1];
    // const y=input.slice(x);
    // setInput(y)
          //input.pop()
