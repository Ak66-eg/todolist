import './Menue.css'
import React, { useContext} from "react"
import { Men } from "../Subject/Subject"

const child=React.memo( function Menue() {
  const {container,personalcount,workcount}=useContext(Men)
  return (
    <div className="menueparent" >
        <div className='head' >
            <h3>Menue</h3>
            <div className='setting'><span></span><span></span><span></span></div>
        </div>
        <div className='inputparent'>
          <i className="fa-solid fa-magnifying-glass"></i>
          <input placeholder='      Search' className='input'  />
        </div>
        <div className='menutask' >
            <h3>Tasks</h3>
            <div className='minitask' > <i className="fa-solid fa-pen-nib"></i><div className='content' > Upcoming</div>  </div>
            <div className='minitask' style={{display:'flex',position:'relative'}}> <i className="fa-solid fa-list-check"></i><div className='content' > today     </div><div style={{}} className='numberof'>{container.length}</div>  </div>
            <div className='minitask' > <i className="fa-solid fa-calendar-days"></i><div className='content' > Calendar</div>  </div>
            <div className='minitask' > <i className="fa-solid fa-note-sticky"></i><div className='content' > stiky wall</div>  </div>
        </div>
        <div className='menutask menulist' >
            <h3>list</h3>
            <div className='minitask' >
              <div  style={{display:'flex'}} className='content color1' > 
                Personal 
                <div className='numberof'>{personalcount}</div>
              </div>  
            </div>
            <div className='minitask' >
              <div style={{display:'flex'}} className='content color2' >
                work    
                <div className='numberof'>{workcount}</div>
              </div> 
            </div>
            <div className='minitask' > <div className='content color3' > List 1</div>  </div>
            <div className='minitask' ><button className='content color4' ><i className="fa-solid fa-plus"></i> Add new list</button>  </div>
        </div>
        <div className='tag'>
            <h3>Tags</h3>
            <div className='minitag' >
                <span>tag 1</span>
                <span>tag 2</span>
                <span>+add tag</span>
            </div>
        </div>
        <div className='footer'>
          <button className="setting">
            <i className="fa-solid fa-sliders"></i>
              setting
          </button>
          <button className="signout">
              <i className="fa-solid fa-right-from-bracket"></i>
              sign out
          </button>
        </div>
    </div>
  )
})
export default child