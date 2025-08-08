import { useContext, useState } from 'react'
import { CountContext } from './Context'

function PropDrilling() {
    let [count,setCount]=useState(0)
  return (
    <div>
        <CountContext.Provider value={count}>
         <Counter   setCount={setCount}/>
         {/* <Button count={count} setCount={setCount}/> */}
        </CountContext.Provider>
    </div>
  )
}

//unsessory send setcount in Count  componet
function Counter({setCount}){
    return(
        <>
        <CounterRender />
         <Button  setCount={setCount}/>

        </>
    )
}

function CounterRender(){
    let count = useContext(CountContext)
    return(
        <>
         <h1>Count:{count}</h1>
        </>
    )
}

function Button({setCount}){
    let count = useContext(CountContext)
    return(
        <>
        <button onClick={()=>setCount(count+1)}>Increment</button> <br />
         <button onClick={()=>setCount(count-1)} >Decrement</button>
       
       
        </>
    )
}
export default PropDrilling