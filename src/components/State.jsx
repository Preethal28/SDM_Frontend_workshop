import React from 'react'
import {useState,useEffects} from 'react'
import {useNavigate} from 'react-router-dom'
export default function State() {
    const[ text , setText ]= useState("MERN")
    const[number,setNum]= useState(0)
    const [isDark,setisDark]=useState(false)
    const nav=useNavigate();
    //useEffect(function,[dependency array])
    //const[State,setState] =useState(initialvallue)
   useEffect(()=>{
    console.log("hellllllllo")
   },[number,isDark])
    return (
    <div style={{
        backgroundColor: isDark ?"black":'white' 
    }}>
        <button onClick={()=>nav("/")}>Home</button>
<p>{text}</p>
<button onClick={()=>setText("Hellooo!!!")}> change text</button>
<br/>
<button onClick={()=>setNum(number+1)}>+</button>
<p>{number}</p>
<button onClick={()=>setNum(number-1)}>-</button>
<br />
<button onClick={()=>setisDark(!isDark)}>toggle</button>
    </div>
  )
}
