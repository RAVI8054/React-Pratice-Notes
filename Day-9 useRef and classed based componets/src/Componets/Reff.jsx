// bcoz useing of dom it is slow and rerenders all code so 
//its wrong;

// import React, { useEffect } from 'react'
// function Reff() {
// let salary = 1000;
// useEffect(()=>{
//     setTimeout(()=>{ 
//     document.querySelector('#salary').innerText=4000
// },3000)

// },[])
//   return (
//     <div>
//        <h1>salary is :<span id='salary'>{salary}</span> Rupees</h1>
//     </div>
//   )
// }

// export default Reff
//---------------------------------------------
//  case 1 when work with DOM
import { useEffect, useRef } from 'react'
function Reff() {

  //   step 1=> iniate hook useRef  
  let spanEl = useRef();

  let salary = 1000;

  useEffect(() => {
    setTimeout(() => {
      spanEl.current.innerHTML = "4000"

    }, 3000)

  }, [])
  return (
    <div>
      {/* step 2 =>  ref value*/}
      <h1>salary is :<span ref={spanEl}>{salary}</span> Rupees</h1>
    </div>
  )
}

export default Reff
// ---------------------------------------------------
// import { useRef } from 'react';

// export default function Form() {
//   const inputRef = useRef(null);

//   function handleClick() {
//     inputRef.current.focus();
//   }

//   return (
//     <>
//       <input ref={inputRef} />
//       <button onClick={handleClick}>
//         Focus the input
//       </button>
//     </>
//   );
// }
