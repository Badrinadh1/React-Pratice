import React,{ useState } from 'react'

const h2Style={color:'White',
    backgroundColor:'black',  
    textAlign:'center',
    padding :'20px'
  
  
  }
  const buttonStyle={
    backgroundColor:'black',
    color:'White',
    textDecration:'none',
    broder:'2px solid grey'
    ,borderRadius:'5px',
    padding:'10px',
    display:'inline-block'
    
  }

function SimpleCounter() {
    let [count, setCount] = useState(0);
  return (
    <div>
       
      <h2 style={h2Style}>Value:{count}</h2>
      <div>
      <button style={buttonStyle}onClick={()=>{setCount(count+1)}}>Increment</button>
    
      <button style={buttonStyle} onClick={()=>{
        if(count>0){
            setCount(count-1)}}}>Decrement</button>
      
      <button style={buttonStyle} onClick={()=>{setCount(0)}}>Reset</button>
      </div>    

      
    </div>
  )
}

export default SimpleCounter
