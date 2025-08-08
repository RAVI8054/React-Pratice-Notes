import { useMemo, useState } from "react";
export default function InputAdd() {
    const [inp1, setInp1] = useState(0);
    const [inp2, setInp2] = useState(0);
    const [count, setCount] = useState(1);

    function addInput1(event) {
        setInp1(Number(event.target.value));
    }

    function addInput2(event) {
        setInp2(Number(event.target.value));
    }

    function handleClick() {
        setCount(count + inp1 + inp2);
    }

    const memo = useMemo(() => {
        return inp1 + inp2;
    }, [inp1, inp2]);

    return (
        <>
            <input type="number" onChange={addInput1} value={inp1} />
            <input type="number" onChange={addInput2} value={inp2} />
            <h1>Sum of inputs: {memo}</h1>
            <h2>Count: {count}</h2>
            <button onClick={handleClick}>Add Inputs to Count</button>
        </>
    );
}
