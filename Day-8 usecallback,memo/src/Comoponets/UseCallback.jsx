import { memo, useCallback, useState } from "react";

export default function UseCallback() {
    let [count, setcount] = useState(0)
    // let a = 100;

    let a = useCallback(function () {
        console.log("i am fn")}, [])
    return (
        <>
            <Demo val={a} />
            <button onClick={() => setcount(count + 1)}>incrment:{count}</button>

        </>
    )
}

 let   Demo = memo(function({ val}) {
    console.log("i am not rendering");
    return (
        <>
            <h1>i am </h1>
              <button onClick={val}>Call Function</button>
        </>
    )
})