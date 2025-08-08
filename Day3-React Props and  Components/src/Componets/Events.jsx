  
function Events() {
    function handle1(e){
        console.log("hello bro");
        
    }
     function handle2(){}
  return (
    <div>
        {/* way-1 without argument */}
        <button onClick={handle1}> click bro</button>
          <button onClick={handle2}> click sis</button>
       {/* way-2 sending argumnets */}
       <button onClick={()=>handle1(10)}> click bro</button>

    </div>
  )
}

export default Events