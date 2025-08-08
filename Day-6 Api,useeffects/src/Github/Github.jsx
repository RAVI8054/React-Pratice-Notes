
import { useEffect, useState } from "react"

function Github({ username }) {
    let [user, setuser] = useState({
        imgUrl: "",
        following: 0,
        followers: 0
    });

    useEffect(() => {
        async function getuser(username) {
           let data= await fetch(`https://api.github.com/users/${username}`)
            let resp = await data.json();
            setuser(() => {
                return {
                    imgUrl: resp.avatar_url,
                    following:resp.following,
                    followers: resp.followers
                }
            })
        }
        getuser(username)
        console.log("hello world");
        
    }, [])

    return (
        <div>
           
            <h2>Username:{username}</h2>
             <img src= {user.imgUrl } alt=""  />
            <h2>followers:{user.followers}</h2>
            <h3>following:{user.following}</h3>
        </div>
    )
}

export default Github