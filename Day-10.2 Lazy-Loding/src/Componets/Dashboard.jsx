
import { useNavigate } from 'react-router-dom';
function Dashboard() {
    const navigate=useNavigate()
    function handleProfile(){
        navigate("/profile")
    }


  return (
    <div>
        <h1>Dashboard</h1><br />
        <button onClick={handleProfile}> visit profile </button>

    </div>

  )
}

export default Dashboard