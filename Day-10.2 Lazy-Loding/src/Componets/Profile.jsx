import { useNavigate } from "react-router-dom"
function Profile() {
    const navigate=useNavigate()
    function handleProfile(){
        navigate("/dashboard")
    }

  return (
    <div><h1>Profile</h1><br />
         <button onClick={handleProfile}> visit dashboard </button>
    </div>
  )
}

export default Profile