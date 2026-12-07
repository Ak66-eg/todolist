import Information from '../Information/Information'
import Menue from '../Menue/Menue'
import './Subject.css'
import { useState,createContext,useEffect} from 'react'
export const Val=createContext(null)
export default function Subject() {
  const[container,setcontainer]=useState(()=>{const saved=localStorage.getItem('tasks') 
                                              return saved?JSON.parse(saved):[]
  })
  const[show,setshow]=useState('all')
  const[sub,setsub]=useState('')
  const[timee,settimee]=useState('')
  const[date,setdate]=useState('')
  const[state,setstate]=useState(false)
  const[selectedtask,setselectedtask]=useState(null)
  const[type,settype]=useState('personal')
const personal = container.filter((e)=>e.type==='personal')
const work = container.filter((e)=>e.type==='work')
  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify([...container]))
  },[container])
  function addtask(){
    const informatio={
      "id":Date.now(),
      'sub': sub,
      'time': timee,
      "date":date,
      "type":type
    }

    setcontainer([...container,informatio])
    setsub('')
    settimee('')
    setdate('')
    settype('')
     }
    // localStorage.clear()   
  return (
    <Val value={{selectedtask,setselectedtask,container,setcontainer,settype,type,date,setdate,personalcount:personal.length,workcount:work.length}}>
      <Menue/>
      <div className="subjectparent" >
        <h2 className="Title" >Today {container.length}</h2>
        <button onClick={()=>setstate(!state)} className='buttonadd' >+ Add new tasks</button>
        {state&&(<div className='adddd'>
          <input value={sub} onChange={(e)=>setsub(e.target.value)} type='text' placeholder='subject' ></input>
          <input value={timee}  onChange={(e)=>settimee(e.target.value)}  type='time'></input>
          <input value={date}  onChange={(e)=>setdate(e.target.value)}  type='date'></input>
          <select value={type}   onChange={(e)=>settype(e.target.value)}   >
              <option ></option>
              <option >personal</option>
              <option >work</option>
          </select>
          {sub&&date&&type?<button onClick={addtask} ><i class="fa-solid fa-plus"></i></button>:<button style={{backgroundColor:"red"}} ><i class="fa-solid fa-plus"></i></button>}
        </div>)}
          <div> 
            <select onChange={(e)=>setshow(e.target.value)}>
              <option>all</option>
              <option>work</option>
              <option>personal</option>
            </select>
            {      
            (show==='all'?container : container.filter(
              (ele)=> ele.type===show
            )).map(
              (ele)=>{return(<div key={ele.id} onClick={()=>setselectedtask(ele)} className='task ' >
              <div className='minitasks' >{ele.sub}</div>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                  {ele.date&&<div><i style={{color:"#00000085"}} className="fa-regular fa-calendar-days"></i>  {ele.date}</div>}
                  <div>{ele.type} </div>
              </div>
              
              </div>)}
            )}
          </div>    
          {/* {container.map((e)=>{
              e.type=='personal'?setpersonal([...personal,e]):setwork([...work,e])
          })}     */}
      </div>
      <Information/>
    </Val>
  )}