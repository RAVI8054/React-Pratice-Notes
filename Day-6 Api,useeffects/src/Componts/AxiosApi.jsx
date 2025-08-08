
import axios from 'axios';
import { useEffect, useState } from 'react';


function AxiosApi() {
    let [axiosData, setAxiosData] = useState([]);
    const Apicall = "https://api.tvmaze.com/search/shows?q=girls"
    //way-1 with then or catch
    // axios.get(Apicall).then(function(res){
    //     console.log(res ,"then");    
    // }).catch(function(err){
    //     console.log(err,"catch"); 
    // })
    //    way-2 async await 
    async function callingapi() {
        let res = await axios.get(Apicall);
        //    console.log(res.data,"res");
        setAxiosData(res.data) // change in state
    }
    useEffect(() => {
        callingapi()
    }, [])
    console.log(axiosData, "1");
    return (
        <div>
            {
                //  `item` = A single object inside that array
                //  `item.score = The score value in that object 
                axiosData.map((item) => {
                    return (
                        <h1 key={item.show.id || index}>{item.score}</h1>
                    )
                })
            }
        </div>
    )
}

export default AxiosApi