
function Magic() {
    let MagicNumber = 7
    let random = Math.floor(Math.random() * 10 + 1)
    return (
        <div>
     {
        random===MagicNumber ? <h1>lucky 7</h1>:<h1>better luck </h1>
     }
     {
        random
     }

        </div>
    )
}

export default Magic;