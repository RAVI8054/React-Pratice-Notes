// import { useEffect, useState } from "react";

// function Timer() {
//   const [time, setTime] = useState(0);

//   useEffect(() => {
//     const id = setInterval(() => {
//       setTime(prevTime => prevTime + 1); // Functional update
//     }, 1000);

//     return () => clearInterval(id); // Cleanup on unmount
//   }, []); // Run once on mount

//   return (
//     <div>
//       <h1>Time: {time}</h1>
//     </div>
//   );
// }

// export default Timer;
// ==============================================
import { useEffect, useState } from "react";

function Timer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setTime(time => time + 1);
    }, 1000);

    return () => clearTimeout(timeoutId);
    // Clean up the timeout if component unmounts or time changes
  }, [time]);
  // Rerun effect every time `time` changes
  // ===============================================
  return (
    <div>
      <h1>Time: {time}</h1>
    </div>
  );
}
// ========================================================
// | `return () => clearTimeout(id);` | Return a function — this is a proper cleanup.  | ✅ Yes    |
// | `return clearTimeout(id);`       | Calls `clearTimeout` now, returns `undefined`. | ❌ No     |


export default Timer;
