import React from 'react'

function Looping() {
  let arr = [10, 20, 30, 40, 50]

  return (
    <div>
      {arr.map((item) => {
        return (
          <h1 key={index}>{item}</h1>
        )
      })
      }
    </div>
  )
}

export default Looping;