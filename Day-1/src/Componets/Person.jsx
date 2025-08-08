
// export default function Person(props) {
//     return (
//         <>
//             <h1>Name:{props.name}</h1>
//             <h1>Age:25</h1>
//             <h1>Job:teacher</h1>
//         </>
//     )
// }

// ===============================
 export default function Person({name,age,job}) {
    return (
        <>
            <h1>Name:{name}</h1>
            <h1>Age:{age}</h1>
            <h1>Job:{job}</h1>
        </>
    )
}
