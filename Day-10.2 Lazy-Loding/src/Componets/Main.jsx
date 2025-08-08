import { Link } from "react-router-dom"
function Main() {
  return (
    <div>
        <h1>Main</h1>
        <Link to="/dashboard"> visit dashboard</Link> <br /> <br />
      <Link to="/profile"> visit profile</Link>
    </div>
  )
}

export default Main