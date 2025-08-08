import { useState } from "react"

function Todos() {
    let TodoArr = [
        { title: "subhe namskar", desc: "good for health" },
        { title: "dophar  namskar", desc: "good for enjoy" },
        { title: "raatri namskar", desc: "good for food" }
    ]
    let [myTodos, setMyTodos] = useState(TodoArr);
    return (
        <>
            <AddTodo todos={TodoArr} setMyTodos={setMyTodos} />
            <Todo todos={myTodos} />
        </>
    )
}

// ===================================================

function Todo({ todos }) {
    return (
        <>
            {todos.map((item, index) => {
                return (
                    <div key={index}>
                        <h1>Title:{item.title}</h1>
                        <p>Desc:{item.desc}</p>
                    </div>
                )
            })
            }
        </>
    )
}
function AddTodo({ todos, setMyTodos }) {
    let [Inp1, setInp1] = useState("")
    let [Inp2, setInp2] = useState("")

    function handleinp1(e) {
        setInp1(e.target.value)
    }
    function handleinp2(e) {
        setInp2(e.target.value)
    }

    function handleAdd() {
        setMyTodos([...todos, { title: Inp1, desc: Inp2 }]);
        setInp1("");
        setInp2("");
    };

    return (<>
        <input onChange={handleinp1} type="text" value={Inp1} /><br />
        <input onChange={handleinp2} type="text" value={Inp2} /><br />
        <button onClick={handleAdd}>Add Todo</button>
    </>)
}

export default Todos;

