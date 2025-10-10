import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"


const useApps = () =>{
    const [apps, setApps] = useState([])
    const [load, setLoad] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        setLoad(true)
        axios('../homeData.json')
        .then(data=>setApps(data.data))
        .catch(err =>setError(err))
        .finally(()=>setLoad(false))
    }, [])

    return {apps, load, error}

}


export default useApps