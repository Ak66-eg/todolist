import Information from '../Information/Information'
import Menue from '../Menue/Menue'
import './Subject.css'
import { useState,createContext,useEffect,useMemo,useCallback} from 'react'
export const Men=createContext(null)
export const Selecteed=createContext(null)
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
const personal =useMemo(()=>container.filter((e)=>e.type==='personal'),[container]) 
const work =useMemo(()=>container.filter((e)=>e.type==='work'),[container]) 
const menvalue=useMemo(()=>({container,personalcount:personal.length,workcount:work.length}),[container])
const Selecteedvalue=useMemo(()=>({container,setcontainer,selectedtask,setselectedtask}),[container,selectedtask])
const [info,setinfo]=useState(false)
  const edit=useCallback((m,ty)=>{
        console.log(m.target.checked)
        const newww=container.map((ele)=>{
          if(ele.id==m.target.id){
            return {...ele, [ty] :(m.target.checked)}
          }
          return ele
})
    setcontainer(newww)  
  },[container]) 


  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(container))
  },[container])
  function addtask(){
    const informatio={
      "id":Date.now(),
      'sub': sub,
      'time': timee,
      "date":date,
      "type":type,
      'done':false
    }
    setcontainer([...container,informatio])
    setsub('')
    settimee('')
    setdate('')
    settype('personal')
     }
    // localStorage.clear()   
    const filtered=useMemo(()=>{
      if(show==='all')return container
      return container.filter((ele)=> ele.type===show) 
    },[container,show])
  return (
    <Men value={menvalue}>
    <Selecteed value={Selecteedvalue}> 
      <Menue/>
      <div className="subjectparent" onClick={()=>{
        
        setselectedtask(null)}} >
        <h2 className="Title" >Today  My love Hagora{container.length}</h2>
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
          {sub&&date&&type?<button onClick={addtask} ><i className="fa-solid fa-plus"></i></button>:<button onClick={(e)=>e.preventDefault()} style={{backgroundColor:"red"}} ><i class="fa-solid fa-plus"></i></button>}
        </div>)}
          <div> 
            <select onChange={(e)=>setshow(e.target.value)}>
              <option>all</option>
              <option>work</option>
              <option>personal</option>
            </select>
            {      
            filtered.map(
              (ele)=>{return(<div key={ele.id} onClick={(e)=>{setselectedtask(ele)
                e.stopPropagation()}
              } className='task ' >
                <div className='bigcheck'  >
                    <input id={`${ele.id}`} type='checkbox' checked={ele.done} onChange={(e)=>edit(e,'done')} className='check'></input>
                    <div className='minitasks' >{ele.sub}</div>
                </div>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                  {ele.date&&<div><i style={{color:"#00000085"}} className="fa-regular fa-calendar-days"></i>  {ele.date}</div>}
                  <div><span  className={`spancolor ${ele.type === 'personal' ? 'red' : 'green'}`} ></span>{ele.type} </div>
              </div>
              
              </div>)}
            )}
          </div>    
      </div>
      <Information />
      </Selecteed>
    </Men>
  )}