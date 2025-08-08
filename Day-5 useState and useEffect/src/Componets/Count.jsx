import React, { useState } from 'react'
function Count() {
    function plus() {
        console.log(count);
        setcount(count + 1)
        console.log(count);
    }

    // batching-code rerenders optimysly
    function minus() {
        console.log(count);
        setcount((count) => count + 1)  // async function so print after console work
        setcount((count) => count + 1)  // async function so print after console work
        setcount((count) => count + 1)  // async function so print after console work
        console.log(count); // its print first
    }
    let [count, setcount] = useState(0);
    return (
        <div>
            <button onClick={plus}>+</button>
            <h1>count:{count}</h1>
            <button onClick={minus}>-</button>
        </div>
    )
}

export default Count