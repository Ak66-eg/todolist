import './App.css'
import Subject from './component/Subject/Subject'
// import Menue from './component/Menue/Menue'
// import Information from './component/Information/Information'
import Overlay from './component/Overlay/Overlay'

function App() {
  return (
      <div className='appparent' >
        <Overlay/>
      {/* <Menue/> */}
      <Subject/>
      {/* <Information/> */}
      </div>
  )
}

export default App
