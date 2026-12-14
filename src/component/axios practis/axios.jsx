import { useState, useEffect} from "react"

export default function Axios() {
    const [user,setuser]=useState('')
  const[loading,setloading]=useState(true)
  const[error,seterror]=useState(null)

  useEffect(()=>{
          async function getuser() {
            
        try{
          const response=await fetch('https://jsonplaceholder.typicode.com/users')
          if(!response.ok){
            throw new Error('stupied')
          }
          const data=await response.json()
          setuser(data)
        }catch (e){
          console.log(e.message)
          seterror(e.message)
        }finally{
          setloading(false)
        }
      } 
      getuser()
  }
    ,[])

  return (
    <div>
        {loading&&(<div> loading... </div>)}
      {error?<p>{error}</p>:user.map((m)=>(<p>{m.nam}</p>))}
    </div>
  )
}
