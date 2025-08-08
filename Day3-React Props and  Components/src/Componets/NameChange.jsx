import { useState } from "react";

function NameChange() {
    let [username,setusername]=useState("smarth")
    function handleLogout(){
        console.log(username, "1");
       setusername("anoynmouse")
        console.log(username,"2");
    }
  return (
    <div>Name:{username}
    <br />
    <button onClick={ handleLogout}>LogOut</button>
    </div>
  )
}

export default NameChange;