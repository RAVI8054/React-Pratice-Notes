import { useState } from "react"

function Todos() {
    const TodoArr = [
        { title: "subhe namskar", desc: "good for health" },
        { title: "dophar namskar", desc: "good for enjoyment" },
        { title: "raatri namskar", desc: "good for food" }
    ];
    const [myTodos, setMyTodos] = useState(TodoArr);
    return (
        <>
            <AddTodo myTodos={myTodos} setMyTodos={setMyTodos} />
            <Todo todos={myTodos} />
        </>
    );
}

// ==========================================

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
function AddTodo({ myTodos, setMyTodos }) {
    const [Inp1, setInp1] = useState("");
    const [Inp2, setInp2] = useState("");

    const handleinp1 = (e) => setInp1(e.target.value);
    const handleinp2 = (e) => setInp2(e.target.value);

    const handleAdd = () => {
        setMyTodos([...myTodos, { title: Inp1, desc: Inp2 }]);
        setInp1("");
        setInp2("");
    };

    return (
        <>
            <input value={Inp1} onChange={handleinp1} type="text" /><br />
            <input value={Inp2} onChange={handleinp2} type="text" /><br />
            <button onClick={handleAdd}>Add Todo</button>
        </>
    );
}

export default Todos;

