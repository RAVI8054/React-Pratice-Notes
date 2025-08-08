import { Routes, Route ,Link} from "react-router-dom";
import Cat from "./Componets/Cat";
import Dog from "./Componets/Dog";
import Mainn from "./Componets/Mainn";

function App() {
  return (
    <>
      <h1>i am app</h1>
      {/* <ul>
        <li><a href="/"> Mainn</a></li>
        <li><a href="/cat">Cat</a></li>
        <li><a href="/dog">Dog</a></li>
      </ul> */}

      <ul>
        <li><Link to="/"> Mainn</Link></li>
        <li><Link to="/Cat">Cat</Link></li>
        <li><Link to="/Dog">Dog</Link></li>
      </ul>

      <Routes>
        <Route element={<Mainn />} path="/" />
        <Route element={<Cat />} path="/cat" />
        <Route element={<Dog />} path="/dog" />

      </Routes>
    </>
  )
}
export default App;