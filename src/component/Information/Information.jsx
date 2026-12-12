import "./Information.css"
import { useContext,useState,useCallback} from "react"
import { Selecteed } from "../Subject/Subject"
export default function Information() {
  const [changdate,setchangdate]=useState(false)
  const {selectedtask,setselectedtask,container,setcontainer}=useContext(Selecteed)
  const edit=useCallback((m,ty)=>{
      if(selectedtask){
        const newww=container.map((ele)=>{
        if(ele.id===selectedtask.id){
            return {...ele, [ty] :m.target.value}
  }
  return ele
})
    setcontainer(newww)
    setselectedtask(newww.find(m=>m.id===selectedtask.id))
    setchangdate(false)
  }
  },[selectedtask,container]) 

  return (
    <div className="infoparent">
<h3>My Final Version</h3>
        <h3>Task :</h3>
        {selectedtask&&<p className="nametask" >{selectedtask?.sub}</p>}
        {selectedtask&&(       <div style={{position:"relative",top:"90px"}}>
            <p className="discrip">description</p>
            <div className="ddd">
              <div className="list" >list:       
                  <select  className="typeselec"  onChange={(e)=>edit(e,'type')}
                  >
                      <option > {selectedtask?.type}</option>
                      {selectedtask?.type==='work'&&<option >personal</option>}
                      {selectedtask?.type==='personal'&&<option >work</option>}
                      {selectedtask?.type===''&&(<>
                      <option >personal</option>
                      <option >work</option>
                                          </>)}
                  </select>

              </div>
              <div style={{position:'relative'}} >Due date: 
                  {selectedtask?.date}
                  {selectedtask?.date&&<button className="changebtn" onClick={()=>setchangdate(true)} >chang date</button>}
                  {changdate&&<input style={{display:"block"}}  onChange={(e)=>edit(e,'date')} type="date" ></input>}
                </div>
            </div>

        </div>)}
 
        {selectedtask&&<button style={{position:"relative",top:"50%",left:"15px",padding:"10px",backgroundColor:"red",color:"white",borderRadius:'10px',fontSize:"20px"}} 
        onClick={()=>{setcontainer(container.filter((e)=>e.id!==selectedtask.id))
          setselectedtask(null)
        }}>delete</button>}
    </div>
  )
}
