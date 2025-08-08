import { useState } from "react"

function GernateRandom() {
    let [num, setnum] = useState("tu ja re")
    
    function Gernate() {
        setnum(Math.floor(Math.random() * 1000000 + 1))
    }

    return (
        <div>
            <button onClick={Gernate}>gernate</button>
            <h1>target:{num}</h1>
        </div>
    )
}

export default GernateRandom