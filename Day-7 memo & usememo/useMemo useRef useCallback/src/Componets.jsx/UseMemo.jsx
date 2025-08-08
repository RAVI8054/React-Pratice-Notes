import { useMemo, useState } from "react"


function UseMemo() {
  let [inp, setInp] = useState(0)
  let [count, setCount] = useState(0)
  function Handleinput(e) {
    setInp(e.target.value)
  }
  function handleclick() {
    setCount(count + 1)
  }

  let memoCount = useMemo(() => {
    let ans = 0;
    for (let i = 0; i <= inp; i++) {
      ans += i;
    }
    return ans;
  }, [inp])
  return (
    <div>
      <input onChange={Handleinput} type="text" value={inp} />
      <h1>sum input:{memoCount}</h1>
      <button onClick={handleclick} >Counter = {count}</button>
    </div>
  )
}

export default UseMemo