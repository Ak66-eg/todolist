import "./Information.css"
import { useContext,useState} from "react"
import { Val } from "../Subject/Subject"

export default function Information() {
  const [changdate,setchangdate]=useState(false)
  const va=useContext(Val)
  return (
    <div className="infoparent">
        <h3>Task :</h3>
        {va[0]?<p className="nametask" >{va[0]?.sub}</p>:(<p className="nametask" >  </p>)}
        <div style={{position:"relative",top:"90px"}}>
            <p className="discrip">discription</p>
            <div className="ddd">
              <div className="list" >list:       
                  <select className="typeselec"  style={{}} 
                  onChange={(e)=>{
                    const ne=[]
                    va[2].map((mm)=>{
                      mm.id===va[0].id ? mm.type=e.target.value:va[3][mm]
                      ne.push(mm)
                  })
                  va[3](ne)}
                  }>
                      <option > {va[0]?.type}</option>
                      {va[0]?.type==='work'&&<option >personal</option>}
                      {va[0]?.type==='personal'&&<option >work</option>}
                      {va[0]?.type===''&&(<>
                      <option >personal</option>
                      <option >work</option>
                                          </>)}
                  </select>

              </div>
              <div style={{position:'relative'}} >Due date: 
                  {va[0]?.date}
                  {va[0]?.date&&<button className="changebtn" onClick={()=>setchangdate(true)} >chang date</button>}
                  {changdate&&<input onChange={(e)=>{
                    const newww=[]
                    va[2].map((ele)=>{
                      {ele.id==va[0].id? ele.date=e.target.value:ele}
                      newww.push(ele)
                    })
                    va[3](newww)
                    setchangdate(false)
                  }} type="date" ></input>}
                </div>
            </div>

        </div>
        <button style={{position:"relative",top:"50%",left:"15px",padding:"10px",backgroundColor:"red",color:"white",borderRadius:'10px',fontSize:"20px"}} 
        onClick={()=>{va[3](va[2].filter((e)=>e!==va[0]))
          va[1](null)
        }}>delete</button>
    </div>
  )
}
