import { useState } from "react"

function Timer() {
    let [count, setcount] = useState(0)
    function handlecountpluse() {
        setcount(count + 1)
    }
    function handlecountminus() {
        if(count>0){
     setcount(count - 1)
        }else{
            console.log("count alrdey 0")
        }
       
    }
    return (
        <div>
            <button onClick={handlecountpluse}>let plus</button>
            <br /><br />
             <h1>timer:{count}</h1>
              <br /><br />
            <button onClick={handlecountminus}>let minus</button>
          
        </div>
    )
}

export default Timer