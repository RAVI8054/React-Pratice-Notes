import { useMemo, useState } from "react";

function TwoInput() {
   let [count, setCount] = useState(0)
   let [inp1, setInp1] = useState(0);
   let [inp2, setInp2] = useState(0);

   function handleInput1(e) {
      setInp1(e.target.value)
   }

   function handleInput2(e) {
      setInp2(e.target.value)
   }
   let memoVal = useMemo(() => {
      let ans = parseInt(inp1) + parseInt(inp2)
      return ans;
   }, [inp1, inp2])

   return (
      <>
         <input type="number" onChange={handleInput1} value={inp1} />
         <input type="number" onChange={handleInput2} value={inp2} />
         <h1>Sum of inputs: {memoVal}</h1>

         <button onClick={() => setCount(count + 1)}>Click:{count}</button>
      </>
   )
}

export default TwoInput;