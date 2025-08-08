import { useState } from "react"


function Counter() {
    let [count, setcount] = useState(0)
    function plus() {
        setcount((count) => count + 1)
        setcount((count) => count + 1)
        setcount((count) => count + 1)

    }
    function minus() {
        setcount((count) => count - 1)
        setcount((count) => count - 1)
        setcount((count) => count - 1)
    }
    return (
        <div>
            <button onClick={plus}>+</button>
            <h1>{count}</h1>
            <button onClick={minus}>-</button>
        </div>
    )
}

export default Counter