import React from 'react'
import useSWR from 'swr'

const fetcher = async()=> {
    const res= await fetch("http://localhost:3000/api/users")
    const data = await res.json()

    return data;
}
const UsersSWR = () => {
    const {data, error} = useSWR("users", fetcher)
    if(error) return "Something Wrong";
    if(!data) return "Loading...."
  return (
    <div>
        {
            data.map((u) => {
                return(
                    <h1 key={u.id}>{u.lastName}</h1>
                )
            })
        }
      
    </div>
  )
}

export default UsersSWR
