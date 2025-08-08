import {memo, useState } from "react";

function Memoo() {
   let [title,setTitle]= useState("samarth")
    
   function handleClick(){
    setTitle(Math.floor(Math.random()*10))
   }
   return (
        <div>
            <MyMemoo namee={title}/>
            <button onClick={handleClick}>Button</button>
            <MyMemoo namee="vohra" />
            <MyMemoo namee="maverick" />
        </div>
    )
}
// function memo use reduse rerendring
let  MyMemoo = memo (function({namee}){
    return (
        <>
            <h1> naam is : {namee}</h1>
        </>
    )
})


// function MyMemoo({namee}){
//     return (
//         <>
//             <h1> naam is : {namee}</h1>
//         </>
//     )
// }


export default Memoo;


