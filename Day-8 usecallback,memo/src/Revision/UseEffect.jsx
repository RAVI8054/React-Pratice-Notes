import axios from "axios"
import { useEffect, useState } from "react"

function UseEffect() {
  let [todos, setTodos] = useState([])
  async function callApi() {
    let resp = await axios.get('https://jsonplaceholder.typicode.com/todos')
    setTodos(resp.data)
    console.log(resp.data, "data");

  }
  useEffect(() => {
    callApi()
  }, [])
  return (
    <div>
      <h1>calling api</h1>
      <div>
        {
          todos.map((item) => {
            return (<>
              <h1>item:{item.id}</h1>
              <h2>titel:{item.title} </h2>
              <h3>iscompleted:{JSON.stringify(item.completed)}</h3>
            </>
            )
          })
        }
      </div>
    </div>
  )
}

export default UseEffect