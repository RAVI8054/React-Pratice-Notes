import React, { useEffect, useState } from 'react'

function CallApi() {
    let [apiData,setapiData]=useState([])
    const Apicall = "https://api.tvmaze.com/search/shows?q=girls"
   function calling(){
     fetch(Apicall)
        .then(function (data) {
            return data.json()
        })
        .then(function (res) {
            // console.log(res, " then x 2");
            setapiData(res) // change in state componet rerender
        })
        .catch(
            function (err) {
                console.log(err, "catch");
            }
        )
   }
  
   //  only first time + when dependecy arraychang
   useEffect(()=>{ calling()},[])
   console.log(apiData,"1");
   
    return (
        <div>CallApi</div>
    )
}

export default CallApi