import axios from "axios"
import { useEffect, useState } from "react"

const useApp = () => {

    const [applications, setApplication] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=> {
        setLoading(true)
        axios("../public/appData.JSON")
        .then(data =>setApplication(data.data))
        .catch(err => setError(err))
        .finally(()=> setLoading(false))
    }, [])

    return [applications, loading, error]

}

export default useApp