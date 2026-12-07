import { useRef } from "react"
import Dashbord from "./component/Dashbord"


const App = () => {
  

const myref= useRef('')
const displayRef=useRef(null)
const data=JSON.parse(localStorage.getItem('myrefdata')) || []

const handlechange =()=>{
  const input = myref.current.value

  displayRef.current.innerHTML = input
  data.push(input)

localStorage.setItem('myrefdata',JSON.stringify(data))
}

  return (
   <>
   <Dashbord/>
   <input className="m-10" type="text" onBlur={handlechange} ref={myref} />
   <h1 ref={displayRef}></h1>
   </>
  )
}

export default App