import "./Information.css"
import { useContext} from "react"
import { Val } from "../Subject/Subject"

export default function Information() {
  const va=useContext(Val)
  // date  6-7
  return (
    <div className="infoparent">
        <h3>Task :</h3>
        {va[0]&&<p style={{padding:"10PX",backgroundColor:'rgb(97 206 102)',color:'white',borderRadius:'10px',textAlign:"center",position:"absolute",right:"15%"}} >{va[0]?.sub}</p>}
        <div style={{position:"relative",top:"90px"}}>
            <p className="discrip">discription</p>
            <div className="ddd">
              <div className="list" >list:       
                  <select  style={{backgroundColor:"rgb(97 206 102 / 41%)",border:"0px",borderRadius:"5px",position:"absolute",left:"62px"}} 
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
                                          </>
                                          )}
                  </select>

              </div>
              <div>Due date: 
                <select>
                  <option>{va[0]?.date}</option>
                  <option><input type="date" ></input></option>
                </select>
                <input type="date" placeholder={va[0]?.date}></input>
                </div>
            </div>

        </div>
        <button style={{position:"relative",top:"65%",left:"15px",padding:"10px",backgroundColor:"red",color:"white",borderRadius:'10px',fontSize:"20px"}} 
        onClick={()=>{va[3](va[2].filter((e)=>e!==va[0]))
          va[1](null)
        }}>delete</button>
    </div>
  )
}
